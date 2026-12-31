# This is a book store project

<i><b>This is a project that simulating a book Library with the options
to borrow books through the shift manager the shift manager checking
the reader criteria and if the book exists and available for borrowing
and then making the borrow proccess.</b></i>

## Book schema:


|Field| description|
|---|---|
|id| the book id-unique|
|title| name of the book|
|copies|amount of the book total copies|
|borrowed|amount of borrowed copies from the total|
|genre|the book's genre|
|minAge| the minimal age required to borrow the book|

## The role of every file in the project:

|file name| description|
|---|---|
| *index.js* |  this file is responsible for managing the whole project requirements.|
| *data.js* | this file is responsible for saving the temproary data array of the books.|

## To run the project use:

```
npm init -y

node index.js
```

### Example of reader borrowing request:

```

runEveningShift({

name: "Noa",

age: 16,

requestIds: ["b1", "b4", "b9", "b3"]});

```

### Author: Shimon Ifrach.
