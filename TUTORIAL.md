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
