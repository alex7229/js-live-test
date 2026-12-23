// 1. Replace the existing values with your own information, then add a new property named city.
// Use dot notation for some of the changes and bracket notation for others.

var me = {
    'name': 'Jake Overall',
    'age': 29,
    'hair color': 'brown'
};

me.age = 32
me.name = "Alex Grin"
me['hair color'] = 'brown' // nothing to change >.<
me['city'] = "Dnipro"

// 2. Iterate over the object and print the property (key) names.
//    Expected: name, age, hair color, city (order may vary)

console.log(Object.keys(me))
