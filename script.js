let rName = "Zabeena";
let month = "November";
console.log("Reader's name: ", rName);
console.log("Current month: ",month);
const title = "All The Light We Cannot See";
const totalPages = 531;
let pagesRead = 11; 
console.log("Book Title: ", title);
console.log(`The book has ${totalPages} pages.`);
console.log(`The reader has read ${pagesRead} pages.`);

function calculateProgress(pagesRead, totalPages){
    let completePercentage = Math.round((pagesRead / totalPages) * 100);
    return completePercentage;
}   
function getReadingStatus(progressPercent){
    if (progressPercent === 100){
        return "Finished";
    } else if (progressPercent> 50 && progressPercent <100){
        return "In Progress"
    } else if (progressPercent<50){
        return "Just Started"
    }
}
function printBookSummary(title, pagesRead, totalPages){
    console.log(`Title: ${title}, ${pagesRead}/${totalPages} pages read - ${getReadingStatus(calculateProgress(pagesRead, totalPages))} `);

}
printBookSummary(title, pagesRead, totalPages)

const bTitles = ["The Metamorphosis", "Great Expectations", "Karamazov Brothers"]
const totalPagesPerBook = [194, 410, 1045]
const pagesReadPerBook = [120, 200, 1045]

for (let i = 0; i < bTitles.length; i++){
    printBookSummary(bTitles[i],pagesReadPerBook[i], totalPagesPerBook[i])
}

function totalPagesRead(pagesReadArray){
    let totalPagesReadAcrossAllBook = 0
    for (let i = 0; i < bTitles.length; i++){
        totalPagesReadAcrossAllBook += pagesReadArray[i]
    }
    return totalPagesReadAcrossAllBook
}

function findBookWithMostPagesLeft(titlesArray, pagesReadArray, totalPagesArray){
    let highestNumOfPagesLeft = 0
    let bookWithHeighestNumberOfPagesLeft = null
    for (let i = 0; i<titlesArray.length; i++){
        let pagesLeft = totalPagesArray[i] - pagesReadArray[i]
        if (highestNumOfPagesLeft <  pagesLeft){
            highestNumOfPagesLeft = pagesLeft
            bookWithHeighestNumberOfPagesLeft = titlesArray[i]
        }
    }
    return bookWithHeighestNumberOfPagesLeft
}

function printReadingSummary(readerName, month, pagesReadArray){
    console.log(`${readerName}'s reading progress for ${month}: ${totalPagesRead(pagesReadArray)} pages read.`)
}

printReadingSummary(rName, month, pagesReadPerBook)
console.log(`Book with most pages left is: ${findBookWithMostPagesLeft(bTitles, pagesReadPerBook, totalPagesPerBook)}`)