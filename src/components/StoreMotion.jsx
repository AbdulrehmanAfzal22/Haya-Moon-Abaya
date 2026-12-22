import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {gsap} from 'gsap';
import '../styles/studio-motion.css';

const revealTargets = [
  '.hood-section__heading', '.hood-category', '.hood-home-products__grid > .luxury-product-card',
  '.hood-why__inner', '.hood-simple-panel', '.hood-review-card', '.hood-instagram-card',
  '.hood-newsletter__copy', '.hood-newsletter__card', '.shop-header', '.shop-product-grid__item',
  '.product-info > h1', '.hood-info > h1', '.wishlist-page > h1', '.cart-experience__items',
].join(',');

export default function StoreMotion(){
  const {pathname} = useLocation();

  useEffect(()=>{
    const main = document.getElementById('main');
    if(!main || !window.IntersectionObserver) return;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', context=>{
      const watched = new WeakSet();
      const observer = new IntersectionObserver(entries=>{
        const entering = entries.filter(entry=>entry.isIntersecting);
        if(!entering.length) return;
        context.add(()=>{
          entering.forEach(({target},index)=>{
            observer.unobserve(target);
            if(target.contains(document.activeElement)) return;
            gsap.fromTo(target,{opacity:.5,y:18},{
              opacity:1,y:0,duration:.55,ease:'power2.out',
              delay:Math.min(index,3)*.04,clearProps:'opacity,transform',
            });
          });
        });
      },{threshold:.08});

      let frame;
      function scan(){
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(()=>{
          for(const target of main.querySelectorAll(revealTargets)){
            if(watched.has(target)) continue;
            watched.add(target);
            observer.observe(target);
          }
        });
      }

      const mutations = new MutationObserver(scan);
      mutations.observe(main,{childList:true,subtree:true});
      scan();

      return ()=>{
        cancelAnimationFrame(frame);
        mutations.disconnect();
        observer.disconnect();
      };
    });

    return ()=>motion.revert();
  },[pathname]);

  return null;
}
