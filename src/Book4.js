import React from 'react'

export const Book4=(props)=>{
    //console.log(props.title,props.imgpath,props.author)
    console.log(props)
    var {title,imgpath,author,children,gnere}=props
    return(
    <div className='book'>
        {/*<h2>{props.title}</h2>
        <img src={props.imgpath} alt="notfound" width="170px"></img>
        <h2>{props.author}</h2>*/}
        <h2>{children}</h2>
        <h2>{title}</h2>
        <h2>{gnere}</h2>
        <img src={imgpath} alt="notfound" width="170px"></img>
        <h2>{author}</h2>
        </div>
    )
}