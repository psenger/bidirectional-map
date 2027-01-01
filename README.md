<div align="center">

<img src="./docs/assets/hero.png" alt="@psenger/bidirectional-map — Set once. Look up from either side in O(1)." width="100%" />

# @psenger/bidirectional-map

**Zero-dependency bidirectional `Map` for JavaScript and Node.js — set once, look up from either side in O(1).**

[![CI](https://github.com/psenger/bidirectional-map/actions/workflows/test.yml/badge.svg)](https://github.com/psenger/bidirectional-map/actions/workflows/test.yml) [![npm version](https://img.shields.io/npm/v/@psenger/bidirectional-map)](https://www.npmjs.com/package/@psenger/bidirectional-map) [![npm downloads](https://img.shields.io/npm/dm/@psenger/bidirectional-map)](https://www.npmjs.com/package/@psenger/bidirectional-map) [![Node >=22](https://img.shields.io/node/v/@psenger/bidirectional-map)](https://nodejs.org/) [![License: MIT](https://img.shields.io/npm/l/@psenger/bidirectional-map)](./LICENSE)

[Installation](#installation) • [Quick start](#quick-start) • [How it works](#how-it-works) • [API](#api) • [Contributing](./CONTRIBUTING.md)

</div>

---

A standard JavaScript `Map` only maps one way. `BiDirectionalMap` extends the native `Map` and stores both `key → value` and `value → key` in a single `set()` call, keeping pairs consistent when either side is reassigned.

- **One call, both directions** — `map.set('us', 1)` enables both `map.get('us')` and `map.get(1)` in O(1).
- **Consistent pairs** — Updating a key or value automatically removes the stale inverse mapping.
- **Native `Map` behavior** — Works with `has`, `delete`, `forEach`, `entries`, `keys`, `values`, `size`, spread, and destructuring.
- **Zero runtime dependencies** — Single small class built to CommonJS with Rollup.

<!--START_SECTION:file:INSTALLATION.md-->
## Installation

```bash
npm install @psenger/bidirectional-map
```

Or with Yarn:

```bash
yarn add @psenger/bidirectional-map
```

Requires **Node.js 22 or later**.

<!--END_SECTION:file:INSTALLATION.md-->

<!--START_SECTION:file:TUTORIAL.md-->
## Quick start

```javascript
const BiDirectionalMap = require('@psenger/bidirectional-map')

const map = new BiDirectionalMap()
map.set('us', 1).set('uk', 44)

console.log(map.get('us')) // 1
console.log(map.get(1))    // 'us'
console.log(map.get('uk')) // 44
console.log(map.get(44))   // 'uk'
```

You can also initialize a map from an iterable of `[key, value]` pairs:

```javascript
const map = new BiDirectionalMap([
  ['read', 1],
  ['write', 2]
])

console.log(map.get('write')) // 2
console.log(map.get(2))       // 'write'
```

Reassigning either side of an existing pair removes the stale inverse entry first:

```javascript
map.set('read', 10)

console.log(map.get('read')) // 10
console.log(map.get(10))     // 'read'
console.log(map.has(1))      // false
```

<!--END_SECTION:file:TUTORIAL.md-->

## How it works

Each `set(a, b)` call stores two entries in the underlying `Map`: `a → b` and `b → a`. Because of this:

- `map.size` is **2x** the number of pairs.
- `map.entries()` yields both directions (`[a, b]` and `[b, a]`).
- Keys and values must be `string` or `number` primitives.
- `Symbol.species` returns `Map` so derived operations return a standard `Map`.

<!--START_SECTION:jsdoc-->
## API

<a name="BiDirectionalMap"></a>

### BiDirectionalMap
BiDirectionalMap

**Kind**: global class  
**See**: [Wikipedia](https://en.wikipedia.org/wiki/Bidirectional_map) for further information  
**Version**: 1.0.9  

* [BiDirectionalMap](#BiDirectionalMap)
    * [new BiDirectionalMap([props])](#new_BiDirectionalMap_new)
    * _instance_
        * [.set(key, value)](#BiDirectionalMap+set) ⇒ [<code>BiDirectionalMap</code>](#BiDirectionalMap)
    * _static_
        * [.Symbol.species](#BiDirectionalMap.Symbol.species) ⇒ <code>MapConstructor</code>

<a name="new_BiDirectionalMap_new"></a>

#### new BiDirectionalMap([props])

| Param | Type | Description |
| --- | --- | --- |
| [props] | <code>Iterable</code> | An iterable of `[key, value]` pairs (e.g. `[['us', 1], ['uk', 44]]`). Each pair is registered in both directions. |

<a name="BiDirectionalMap+set"></a>

#### biDirectionalMap.set(key, value) ⇒ [<code>BiDirectionalMap</code>](#BiDirectionalMap)
Sets a bidirectional relationship between `key` and `value`, removing any stale
mapping involving either side first. Only `string` and `number` values are supported.

**Kind**: instance method of [<code>BiDirectionalMap</code>](#BiDirectionalMap)  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> \| <code>number</code> | The first member of the pair. |
| value | <code>string</code> \| <code>number</code> | The second member of the pair. |

<a name="BiDirectionalMap.Symbol.species"></a>

#### BiDirectionalMap.Symbol.species ⇒ <code>MapConstructor</code>
Overwrite BiDirectionalMap species to the parent Map constructor

**Kind**: static property of [<code>BiDirectionalMap</code>](#BiDirectionalMap)  

<!--END_SECTION:jsdoc-->

## Development

```bash
npm install
npm run test:lint   # StandardJS linter
npm test            # Jest unit tests with coverage
npm run build       # Clean, bundle dist/, and regenerate README.md
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the branching workflow, pull request checklist, and coding conventions. Report vulnerabilities per [SECURITY.md](./SECURITY.md).

## License

<!--START_SECTION:file:LICENSE-->
MIT License

Copyright (c) 2021 Philip A Senger

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

<!--END_SECTION:file:LICENSE-->

---

<div align="center">

**Built for fast, consistent two-way lookups with zero dependencies.**

[Report a bug](https://github.com/psenger/bidirectional-map/issues) • [Contributing](./CONTRIBUTING.md) • [npm package](https://www.npmjs.com/package/@psenger/bidirectional-map)

</div>
