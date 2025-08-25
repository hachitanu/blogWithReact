import React, { useEffect, useState } from 'react'
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
// src/firebase-config.js
import { auth, db } from "../firebase.jsx"; // Firebaseの設定ファイルをインポート
import './Home.css'

const Home = () => {
  const [postList, setPostList] = useState([]);

  useEffect(() => {
    const getPosts = async () => {
      const data = await getDocs(collection(db, "posts"));
      console.log(data.docs.map((doc) => doc.data()));
      // console.log(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
      // ここで取得したデータを状態に保存するなどの処理を行うことができます
      // 例: setPosts(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
      setPostList(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };
    getPosts();
  },[]);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "posts", id));
    window.location.href = "/"; // ページをリロードして最新の状態を反映
  };

  return (
    <div className="homePage">
      {postList.map((post) => { 
        return(
          <div className="postContents" key={post.id}>
        <div className="postHeader">
          <h1>{post.title}</h1> 
          </div>
        
        <div className="postTextContainer">
          {post.postText}
        </div>
        <div className="nameDeleteButton">
          <h3>@{post.username || "匿名"}</h3>
          {post.userId === auth.currentUser?.uid &&(
            <button onClick={() => handleDelete(post.id)}>削除</button>
            )}
          
        </div>  
        </div>
        )

      })}
      
      </div>
  )
}

export default Home