
var bookinfo=[{title:"Ideas and Opinions",
    imgpath:"https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg", author:" Albert Einstein", gnere:"Biographi"},
    {
        title:"Savitribai Phule",
        imgpath:"https://m.media-amazon.com/images/I/71Dtgi9VIlL._SY425_.jpg" ,author:"  by G. A. Ugale"
    },
    {
        title:"The World as I See It", imgpath:"https://m.media-amazon.com/images/I/81RViQwXYuL._SY522_.jpg",
        
        author:" Albert Einstein", gnere:"Biographi"

    }
]
export const BookList3 = () => {
  return (
    <div className='booklist'>
        {bookinfo.map((book)=>{
           // var {title,imgpath,author, gnere}=book
        var {id}=book;
            return(
                <>
                    {/*<Book2 title={title} imgpath={imgpath} author={author}  gnere={ gnere}></Book2>*/}
                    <Book2 key={id}{...book}></Book2>
                </>
            )
        })}
        {/*<Book2 title={bookinfo[0].title}
        imgpath={bookinfo[0].imgpath} author={bookinfo[0].author} gnere={bookinfo[0].gnere}>Book1</Book2>
        <Book2 itle={bookinfo[1].title}
        imgpath={bookinfo[1].imgpath} author={bookinfo[1].author}>Book2</Book2>
        <Book2 itle={bookinfo[0].title}
        imgpath={bookinfo[2].imgpath} author={bookinfo[2].author} gnere={bookinfo[2].gnere}>Book3</Book2> */}

    </div>
  )
}

const Book2=(props)=>{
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