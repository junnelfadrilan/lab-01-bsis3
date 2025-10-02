
import React, { Component } from 'react';
import './ContentRating.css';
import myimage from '../assets/react.svg'

class ContentRating extends Component {
  constructor() {
    super();

    this.state = {
      like : 0,
      dislike : 0,

      handlike:() =>{
        this.setState((prevState) => ({
          like: prevState.like + 1
        }));
      },

      hanldedislike:() => {
        this.setState((prevState) =>({
          dislike: prevState.dislike + 1
        }));

      }
    }
  }
  render() {
    return (
     <>
     <h1>Text Content Rating</h1>
     <div className='content-rating'>
      <img src ={myimage} alt=""/>
      <div className='rating-button'>
         <button className='like-button' onClick={this.state.handlike}>Like {this.state.like}</button>
         <button className='dislike-button' onClick={this.state.hanldedislike}>Dislike {this.state.dislike}</button>
      </div>
     

     </div>
     </>
    );
  }
}

export default ContentRating;
