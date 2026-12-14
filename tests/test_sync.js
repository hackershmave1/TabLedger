// Tests for cross-device sync in background.js.
// Run: node tests/test_sync.js
//
// Each "device" is its own vm context with its own chrome.storage.local and a
// shared chrome.storage.sync that enforces Chrome's quotas.

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const source = fs.readFileSync(path.join(__dirname, "..", "background.js"), "utf8");

let passed = 0;
let failed = 0;
function check(label, condition) {
  if (condition) {
    passed++;
    console.log(`  ✓ ${label}`);
  } else {
    failed++;
    console.log(`  ✗ ${label}`);
  }
}

function makeSyncStore() {
  const data = {};
  const bytes = (key, value) => key.length + Buffer.byteLength(JSON.stringify(value));
  const total = () => Object.entries(data).reduce((sum, [k, v]) => sum + bytes(k, v), 0);
  return {
    data,
    async get(keys) {
      if (keys === null || keys === undefined) return JSON.parse(JSON.stringify(data));
      const list = Array.isArray(keys) ? keys : [keys];
      const out = {};
      for (const k of list) if (k in data) out[k] = JSON.parse(JSON.stringify(data[k]));
      return out;
    },
    async set(items) {
      const next = { ...data, ...JSON.parse(JSON.stringify(items)) };
      for (const [k, v] of Object.entries(items)) {
        if (bytes(k, v) > 8192) throw new Error("QUOTA_BYTES_PER_ITEM quota exceeded");
      }
      const nextTotal = Object.entries(next).reduce((sum, [k, v]) => sum + bytes(k, v), 0);
      if (nextTotal > 102400) throw new Error("QUOTA_BYTES quota exceeded");
      if (Object.keys(next).length > 512) throw new Error("MAX_ITEMS quota exceeded");
      Object.assign(data, JSON.parse(JSON.stringify(items)));
    },
    async remove(keys) {
      for (const k of Array.isArray(keys) ? keys : [keys]) delete data[k];
    },
    total
  };
}

function makeDevice(syncStore, deviceId) {
  const local = { deviceId };
  const chrome = {
    runtime: {
      onStartup: { addListener() {} },
      onInstalled: { addListener() {} },
      onMessage: { addListener() {} }
    },
    storage: {
      local: {
        async get(key) {
          if (typeof key === "string") return key in local ? { [key]: JSON.parse(JSON.stringify(local[key])) } : {};
          return JSON.parse(JSON.stringify(local));
        },
        async set(items) {
          Object.assign(local, JSON.parse(JSON.stringify(items)));
        }
      },
      sync: syncStore
    },
    bookmarks: {
      async removeTree() {},
      async remove() {},
      async getChildren() { return []; },
      async getTree() { return [{ id: "0", children: [] }]; }
    }
  };
  const context = vm.createContext({ chrome, console, TextEncoder, URL, crypto: require("crypto").webcrypto });
  vm.runInContext(source, context);
  return {
    local,
    chrome,
    run: (code) => vm.runInContext(code, context),
    sync: () => vm.runInContext("syncNow()", context),
    call: (name, arg) => {
      context.__arg = arg;
      return vm.runInContext(`${name}(__arg)`, context);
    }
  };
}

function session(id, title, urls, extra = {}) {
  return {
    id,
    title,
    createdAt: new Date(2026, 3, Number(String(id).replace(/\D/g, "").slice(-2)) % 28 + 1).toISOString(),
    tabCount: urls.length,
    categoryCount: 1,
    bookmarkIds: [],
    categories: ["Reading"],
    items: urls.map((url, i) => ({
      title: `Page ${i}`,
      url,
      hostname: "example.com",
      category: "Reading",
      tags: ["a", "b"],
      bookmarkId: `${id}-${i}`
    })),
    ...extra
  };
}

(async () => {
  console.log("sync: two devices with colliding local ids");
  {
    const store = makeSyncStore();
    const A = makeDevice(store, "dev-A");
    const B = makeDevice(store, "dev-B");
    A.local.savedSessions = [session("5", "From A", ["https://a.test/1", "https://a.test/2"])];
    B.local.savedSessions = [session("5", "From B", ["https://b.test/1"])];

    await A.sync();
    await B.sync();
    await A.sync();

    const titlesA = A.local.savedSessions.map((s) => s.title).sort();
    const titlesB = B.local.savedSessions.map((s) => s.title).sort();
    check("A has its own and B's session", JSON.stringify(titlesA) === JSON.stringify(["From A", "From B"]));
    check("B has its own and A's session", JSON.stringify(titlesB) === JSON.stringify(["From A", "From B"]));
    check("neither session overwrote the other", store.data && Object.keys(store.data).filter((k) => k.startsWith("sync:s:")).length === 2);
    const second = await B.sync();
    check("an unchanged second sync pushes nothing", second.pushed === 0 && second.pulled === 0);
    check("pulled copies are never pushed back",
      Object.values(store.data).filter((v) => v && v.syncId && v.origin === "dev-B").length === 1);
  }

  console.log("sync: delete on the origin device");
  {
    const store = makeSyncStore();
    const A = makeDevice(store, "dev-A");
    const B = makeDevice(store, "dev-B");
    A.local.savedSessions = [session("7", "Doomed", ["https://a.test/1"])];
    await A.sync();
    await B.sync();
    check("B pulled it", B.local.savedSessions.length === 1);

    await A.call("deleteArchiveSession", { sessionId: "7" });
    await A.sync();
    const result = await B.sync();
    check("B removed its copy", B.local.savedSessions.length === 0 && result.removed === 1);
    await A.sync();
    await B.sync();
    check("it does not come back", A.local.savedSessions.length === 0 && B.local.savedSessions.length === 0);
  }

  console.log("sync: delete a pulled copy on another device");
  {
    const store = makeSyncStore();
    const A = makeDevice(store, "dev-A");
    const B = makeDevice(store, "dev-B");
    A.local.savedSessions = [session("9", "Shared", ["https://a.test/1"])];
    await A.sync();
    await B.sync();
    const copyId = B.local.savedSessions[0].id;

    await B.call("deleteArchiveSession", { sessionId: copyId });
    await B.sync();
    await A.sync();
    check("A keeps its session locally", A.local.savedSessions.length === 1);
    check("A is marked as no longer syncing it", A.local.savedSessions[0].syncExcluded === true);
    check("the sync record is gone", !Object.keys(store.data).some((k) => k.startsWith("sync:s:")));
    await A.sync();
    check("A does not push it again", !Object.keys(store.data).some((k) => k.startsWith("sync:s:")));
  }

  console.log("sync: deleting the last tab counts as deleting the session");
  {
    const store = makeSyncStore();
    const A = makeDevice(store, "dev-A");
    const B = makeDevice(store, "dev-B");
    A.local.savedSessions = [session("11", "One tab", ["https://a.test/1"])];
    await A.sync();
    await B.sync();
    check("B pulled it", B.local.savedSessions.length === 1);

    await A.call("deleteArchiveItem", { sessionId: "11", bookmarkId: "11-0" });
    check("session is gone from A", A.local.savedSessions.length === 0);
    check("A recorded a pending delete", (A.local.syncPendingDeletes || []).length === 1);
    await A.sync();
    await B.sync();
    check("B removed its copy", B.local.savedSessions.length === 0);
  }

  console.log("sync: pending delete is only recorded after the save");
  {
    const store = makeSyncStore();
    const A = makeDevice(store, "dev-A");
    A.local.savedSessions = [session("13", "Keep", ["https://a.test/1"])];
    await A.sync();
    let failed = false;
    const realSet = A.chrome.storage.local.set;
    A.chrome.storage.local.set = async () => { throw new Error("disk full"); };
    try {
      await A.call("deleteArchiveSession", { sessionId: "13" });
    } catch (_e) {
      failed = true;
    }
    A.chrome.storage.local.set = realSet;
    check("the delete failed", failed);
    check("no tombstone was queued", !(A.local.syncPendingDeletes || []).length);
  }

  console.log("sync: one oversized session does not block the others");
  {
    const store = makeSyncStore();
    const A = makeDevice(store, "dev-A");
    const huge = session("21", "x".repeat(50), ["https://a.test/1"]);
    huge.items = Array.from({ length: 80 }, (_v, i) => ({
      title: "t",
      url: `https://a.test/${i}`,
      category: `Category ${i} ` + "c".repeat(400),
      tags: []
    }));
    A.local.savedSessions = [huge, session("22", "Normal", ["https://a.test/ok"])];
    const result = await A.sync();
    check("no error", result.error === null);
    check("both sessions were pushed", result.pushed === 2);
    check("the huge one is trimmed to fit, not dropped", result.oversized === 0);
    const record = Object.values(store.data).find((v) => v && v.title === "Normal");
    check("normal session is in sync storage", Boolean(record));
    const bigRecord = Object.entries(store.data).find(([k, v]) => k.startsWith("sync:s:") && v.title.startsWith("xxxx"));
    check("huge session record is within the item limit",
      Boolean(bigRecord) && bigRecord[0].length + Buffer.byteLength(JSON.stringify(bigRecord[1])) <= 8192);
  }

  console.log("sync: total quota, including other devices' old-format records");
  {
    const store = makeSyncStore();
    // Old-format records from another device that has not upgraded yet.
    for (let i = 0; i < 10; i++) {
      store.data[`sync:session:${i}`] = {
        id: String(i), deviceId: "dev-OLD", title: "old", categories: [], tags: [],
        urls: Array.from({ length: 120 }, (_v, n) => `https://old.test/${i}/${n}`)
      };
    }
    const A = makeDevice(store, "dev-A");
    const sessions = [];
    for (let i = 0; i < 25; i++) {
      sessions.push(session(String(100 + i), `Big ${i}`, Array.from({ length: 70 }, (_v, n) => `https://a.test/${i}/page-number-${n}-long-path`)));
    }
    A.local.savedSessions = sessions;
    const result = await A.sync();
    check("no quota error", result.error === null);
    check("some sessions were skipped, not failed", result.skipped > 0);
    check("sync storage stays under the total limit", store.total() <= 102400);
    check("another device's old records are left alone", Object.keys(store.data).filter((k) => k.startsWith("sync:session:")).length === 10);
  }

  console.log("sync: migration of the old format");
  {
    const store = makeSyncStore();
    store.data["sync:index"] = ["1"];
    store.data["sync:session:1"] = { id: "1", deviceId: "dev-A", title: "old", categories: [], tags: [], urls: [] };
    const A = makeDevice(store, "dev-A");
    A.local.savedSessions = [session("1", "Mine", ["https://a.test/1"])];
    await A.sync();
    check("this device's old records are removed", !("sync:session:1" in store.data) && !("sync:index" in store.data));
    check("local sessions got a syncId", Boolean(A.local.savedSessions[0].syncId));
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
