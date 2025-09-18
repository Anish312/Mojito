import React from 'react'
import "./Cocktails.css"
import leftLeaf from "../../images/hero-left-leaf.png";
import rightLeaf from "../../images/hero-right-leaf.png";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
function Cocktails() {
    useGSAP(()=> {

        const parallaxTimeline = gsap.timeline({
            scrollTrigger:{
                trigger: "#cocktails",
                start: "top 305",
                end: "bottom 80%",
                scrub: true
            }
        })

        parallaxTimeline.from(".cocktails-leaf-left", {
            x: -100, y:60
        
          }).from(".cocktails-leaf-right", {
            x: 50,
            y:50
          });

    })
  return (


    <section id="cocktails" className='cocktails'>
        <img src={leftLeaf} alt="" className='cocktails-leaf-left' />
        <img src={rightLeaf} alt="" className='cocktails-leaf-right' />

        <div className='cocktails-lists'>
            <div className='popular'>
                <h2>Most Popular Cocktails:</h2>
                <ul>
                    <li>
                        <div>
                            <h3>Cocktail 1</h3>
                            <p>AU | 600ml</p>
                        </div>
                        <span>- 22$</span>
                    </li>
                    <li>
                        <div>
                            <h3>Cocktail 2</h3>
                            <p>AU | 600ml</p>
                        </div>
                        <span>- 22$</span>
                    </li>
                    <li>
                        <div>
                            <h3>Cocktail 3</h3>
                            <p>AU | 600ml</p>
                        </div>
                        <span>- 22$</span>
                    </li>
                    <li>
                        <div>
                            <h3>Cocktail 4</h3>
                            <p>AU | 600ml</p>
                        </div>
                        <span>- 22$</span>
                    </li>
                    

                </ul>
            </div>
                  <div className='loved'>
                <h2>Most Loved Cocktails:</h2>
                <ul>
                    <li>
                        <div>
                            <h3>Cocktail 1</h3>
                            <p>AU | 600ml</p>
                        </div>
                        <span>- 22$</span>
                    </li>
                    <li>
                        <div>
                            <h3>Cocktail 2</h3>
                            <p>AU | 600ml</p>
                        </div>
                        <span>- 22$</span>
                    </li>
                    <li>
                        <div>
                            <h3>Cocktail 3</h3>
                            <p>AU | 600ml</p>
                        </div>
                        <span>- 22$</span>
                    </li>
                    <li>
                        <div>
                            <h3>Cocktail 4</h3>
                            <p>AU | 600ml</p>
                        </div>
                        <span>- 22$</span>
                    </li>
                </ul>
            </div>
        </div>
    </section>
  )
}

export default Cocktails