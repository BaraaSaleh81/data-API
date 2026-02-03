import React, { useEffect, useState } from 'react'

export default function Home() {

    const [posts,setPosts] = useState([]);
    const [isLoader,setIsLoader] = useState(true);
    const [error,setError] = useState('');
    const getPosts = async()=>{
        try{
          const respons = await fetch("https://forkify-api.jonas.io/api/v2/recipes?search=pizza");
          const data = await respons.json();
          console.log(data);
          setPosts(data.data.recipes) ;
        
        }
        catch(error){
            
            setError("Error");
        }
        finally{
            setIsLoader(false);
        }
    }
    useEffect( ()=>{
       getPosts();
    },[])

     if(isLoader){
        return<h2>please waie</h2>}
     if(error){
        return<h2>{error}</h2>
     }
     
  return (
        <section className='posts'>
            <div className='container'>
                <div className='row'>
                     {posts.map( post=> {
                       return <div className='col-md-4'>
                        <div className='post'>
                            <h2>{post.title}</h2>
                            </div>
                        </div>
                     } ) }
                </div>
            </div>
        </section>  
  )
}