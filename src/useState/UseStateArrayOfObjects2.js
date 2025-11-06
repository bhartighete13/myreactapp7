import React from 'react'
import { bookinfo } from '../bookinfo'
import { useState } from 'react';
export const UseStateArrayOfObjects2 = () => {

    var [books,setBooks]=useState(bookinfo);
    var removeAllBooks=()=>{
        books=[];
        setBooks([]);
    }
    var addAllBooks=()=>{
        setBooks(bookinfo);
    }
    var removeBookById=(bid)=>{
        var balanceBooks=books.filter((book)=>{
            return book.id!==bid;
        })
        setBooks(balanceBooks); 
    

        
    }
return (
    <div>

        {books.length!=0?<button onClick={removeAllBooks}>Remove All Books</button>:<button onClick={addAllBooks}>Add All Books</button>}
    <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Title</th>
                        <th>Image</th>
                        <th>Author</th>
                        <th>DElete Option</th>
                    </tr>
                </thead>
                <tbody>
    {books.map((book)=>{
        var{id,title,imgpath,author}=book;
        return(
                        <tr>
                        <td>{id}</td>
                        <td>{author}</td>
                        <td><img src={imgpath} alt="not found" width="100px" height="100px"></img></td>
                        <td>{author}</td>
                        <td><button onClick={()=>{removeBookById(id)}}>Remove Book</button></td>
                    </tr>
            )
    })}
    </tbody>
    </table>
    </div>
  )
}
