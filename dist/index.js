'use strict';

/*
 * Copyright (c) 2021, Philip A Senger (https://github.com/psenger/bidirectional-map/blob/main/LICENSE)
 */

/**
 * A bidirectional Map where keys and values reference each other (A->B and B->A),
 * providing O(1) lookup in either direction. Extends the native JavaScript Map.
 * @version 1.0.9
 * @see {@link https://en.wikipedia.org/wiki/Bidirectional_map|Wikipedia} for further information
 * @param {Iterable} [props] - An iterable of `[key, value]` pairs (e.g. `[['us', 1], ['uk', 44]]`). Each pair is registered in both directions.
 * @constructs BiDirectionalMap
 * @class BiDirectionalMap
 */
class BiDirectionalMap extends Map {
  /**
   * Overwrite BiDirectionalMap species to the parent Map constructor
   * @return {MapConstructor}
   */
  static get [Symbol.species] () {
    return Map
  }

  constructor (props) {
    super(props);
    if (props && typeof props[Symbol.iterator] === 'function') {
      for (const [key, value] of props) {
        this.set(value, key);
      }
    }
  }

  /**
   * Sets a bidirectional relationship between `key` and `value`, removing any stale
   * mapping involving either side first. Only `string` and `number` values are supported.
   * @override
   * @param {string|number} key - The first member of the pair.
   * @param {string|number} value - The second member of the pair.
   * @returns {BiDirectionalMap}
   */
  set (key, value) {
    // 1.) remove any existing relationships
    if (super.has(key) || super.has(value)) {
      const a = super.get(key);
      const b = super.get(value);
      super.delete(a);
      super.delete(b);
      super.delete(key);
      super.delete(value);
    }
    // 2.) now set the relationship
    super.set(key, value);
    super.set(value, key);
    return this
  }
}

module.exports = BiDirectionalMap;
//# sourceMappingURL=index.js.map
