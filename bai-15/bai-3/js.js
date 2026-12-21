
// 1. myForEach()
Array.prototype.myForEach = function(callback) {
    for (let i = 0; i < this.length; i++) {
        callback(this[i], i, this);
    }
};

// 2. myMap()
Array.prototype.myMap = function(callback) {
    const result = [];

    for (let i = 0; i < this.length; i++) {
        result.push(callback(this[i], i, this));
    }
    return result;
};

// 3. myFilter()
Array.prototype.myFilter = function(callback) {
    const result = [];

    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            result.push(this[i]);
        }
    }
    return result;
};

// 4. myFind()
Array.prototype.myFind = function(callback) {
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            return this[i];
        }
    }
    return undefined;
};

// 5. mySome()
Array.prototype.mySome = function(callback) {
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            return true;
        }
    }
    return false;
};

// 6. myEvery()
Array.prototype.myEvery = function(callback) {
    for (let i = 0; i < this.length; i++) {
        if (!callback(this[i], i, this)) {
            return false;
        }
    }
    return true;
};

// 7. myIncludes()
Array.prototype.myIncludes = function(value) {
    for (let i = 0; i < this.length; i++) {
        if (this[i] === value || (this[i] !== this[i] && value !== value)) {
            return true;
        }
    }
    return false;
};

// 8. myReduce()
Array.prototype.myReduce = function(callback, initialValue) {
    let acc;
    let i = 0;

    if (arguments.length >= 2) {
        acc = initialValue;
    } else {
        if (this.length === 0) {
            throw new TypeError("Reduce of empty array with no initial value");
        }
        acc = this[0];
        i = 1;
    }
    for (; i < this.length; i++) {
        acc = callback(acc, this[i], i, this);
    }
    return acc;
};


// TEST
const nums = [1, 2, 3, 4, 5];
nums.myForEach((n, i) => console.log(`${i}: ${n}`));
console.log(nums.myMap(n => n * 2));
console.log(nums.myFilter(n => n % 2 === 0));
console.log(nums.myFind(n => n > 3));
console.log(nums.myFind(n => n > 10));
console.log(nums.mySome(n => n > 4));
console.log(nums.myEvery(n => n > 0));
console.log(nums.myIncludes(3));
console.log(nums.myReduce((acc, n) => acc + n, 0));
console.log(nums.myReduce((acc, n) => acc * n));
console.log(nums);