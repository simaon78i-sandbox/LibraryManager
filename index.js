import { books } from "./data.js";

const LIBRARY_NAME = "EIRONY KIRYAT YOVEL JERUSALEM";
const shift = {readerName:"", opened:false, borrowedCount:0};

export function describeBook(book) {
    return `=====================
    Book description
=====================
id:${book.id}
title:${book.title}
copies:${book.copies}
borrowed:${book.borrowed}
available copies:${book.copies-book.borrowed}
genre:${book.genre}
min age:${book.minAge}
`
}

export function canBorrow(book, readerAge){
    return book.minAge<=readerAge && (book.copies-book.borrowed>0) && findBookById(books,book.id);
}

export function availableTitles(books) {
    const res = [];
    for (const book of books) {
        if (book.copies > book.borrowed) {
            res.push(book.title);
        }
    }
    return res;
}

export function totalAvailableCopies(books) {
    let freeCopiesAmount = 0;
    for (const book of books) {
        freeCopiesAmount += (book.copies - book.borrowed);
    }
    return freeCopiesAmount;
}

export function findBookById(books, id) {
    return books.find((book) => book.id === id);
}

export function borrowOne(books, id, readerAge) {
    const book = findBookById(books, id);
    if (canBorrow(book,readerAge)) {
        book.borrowed++;
        return book;
    }
}

export function filterBooks(books, predicate) {
    const resArr = [];
    for (const book of books) {
        if (predicate(book)) {
            resArr.push(book);
        }
    }
    return resArr;
}

export function titlesByGenre(books, genre) {
    return filterBooks(books, (book) => book.genre == genre).map((book)=>book.title);
}

export function delay(ms) {
    return new Promise(
        (resolve, reject) => {
            setTimeout(
                (err, data) => err ? reject(err) : resolve(data)
                , ms
            )
        }
    )
}

export function fetchBookById(id){
    const book = findBookById(books,id);  
    return new Promise(
        (resolve,reject)=>{
            delay(1000).then(()=>{
                book ? resolve(book): reject(Error(`book id ${id} did not found.`));
            })
        }
    )
}

export async function runEveningShift(reader){
    shift.opened=true;
    shift.readerName = reader.name;
    shift.borrowedCount = reader.requestIds.length;
    let skipped=0;
    let borrowedCount = 0;

    for(const bookId of reader.requestIds){
        try{
            const book = await fetchBookById(bookId);
            const borrowed = borrowOne(books,book.id,reader.age);
            if(!borrowed){
                throw new Error(`the book ${bookId} have no available copies or your age doesnt fit for this book!`);
            }
            borrowedCount++;
        }
        catch(error){
            skipped++;
            console.log(error.message);
        } 
    }
    console.log(`
${LIBRARY_NAME}
reader name:${reader.name}
reader age:${reader.age}
amount of skipped books:${skipped}
amount of borrorwed books:${borrowedCount}
`);
}


runEveningShift({

name: "Noa",

age: 16,

requestIds: ["b1", "b4", "b9", "b3"],

});
