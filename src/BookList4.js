import React from 'react'
import { Book4 } from './Book4';
import { bookinfo } from './bookinfo';

export const BookList4 = () => {
return (
    <div className='booklist'>
        {bookinfo.map((book)=>{
           // var {title,imgpath,author, gnere}=book
        var {id}=book;
            return(
                <>
                    {/*<Book2 title={title} imgpath={imgpath} author={author}  gnere={ gnere}></Book2>*/}
                    <Book4 key={id}{...book}></Book4>
                </>
            )
        })}  
    </div>
  )
}
