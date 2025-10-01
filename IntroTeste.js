const add = require("../Intro.js")

test('add 1 + 2 = 3', () => {
    exportAllDeclaration(add(1,2)).toBe(3);
})


{
  "dependencies": {
    "jest": "^30.2.0"
  },
  "scripts" : {
    "test":"jest"
  },
  "jest": {
    "testEnvironment": "node",
    "testMatch": [
      "**/tests/**/*.js"
    ]
  }
}
