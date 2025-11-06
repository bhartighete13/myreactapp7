import React from 'react'
//var title="Ideas and Opinions";
//var imgpath="https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg";
//var author=" Albert Einstein";
var sampleobj={id:100,name:"Rohan",age:23};
var samplearr=[{id:100,name:"Rohan",age:23},{id:101,name:"Sohan",age:25}]
export const BookList = () => {
  return (
    <div className='booklist'>
        <Book1 title="Ideas and Opinions"
        imgpath="https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg" author=" Albert Einstein" gnere="Biografi">Book1</Book1>
        <Book1 title="Savitribai Phule"
        imgpath="https://m.media-amazon.com/images/I/71Dtgi9VIlL._SY425_.jpg" author="  by G. A. Ugale">Book2</Book1>
        <Book1 title="Ideas and Opinions"
        imgpath="https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg" author=" Albert Einstein" gnere="Biografi">Book3</Book1>
    </div>
  )
}
const Book1=(props)=>{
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
const Book=()=>{

    return(

        // <article className='book'>
        //     <h2>Ideas and Opinions</h2>
        //     <img src="https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg" alt="notfound" width="170px"></img>
        //     <h5>by Albert Einstein.</h5>
        // </article>
        <artical className='book'>
            <h3>{5000+500+10}</h3>
            <h2>{sampleobj.id}---{sampleobj.name}--{sampleobj.age}</h2>
            <h2>{samplearr[0].id}--{samplearr[0].name}--{samplearr[0].age}</h2>
            <h2>{samplearr[1].id}--{samplearr[1].name}--{samplearr[1].age}</h2>
            {/*<h2>{title}</h2>
            <img src={imgpath} alt="notfound" width="170px"></img>
            <h5>{author}</h5> */}
        </artical>
    )

    
}