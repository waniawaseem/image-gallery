const imageData=[
    {id:1,url:"https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?cs=srgb&dl=pexels-pixabay-417173.jpg&fm=jpg",alt:"Mountain",category:"mountains",liked:false,likes:12},
    {id:2,url:"https://www.shutterstock.com/image-photo/maldives-island-beach-tropical-landscape-600nw-2547983501.jpg",alt:"Beach",category:"sea",liked:true,likes:5},
    {id:3,url:"https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Zm9yZXN0fGVufDB8fDB8fHww",alt:"Forest",category:"wildlife",liked:false,likes:8},
    {id:4,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIJaifeUFaUJEbbDIW1BFRZgilQ2_BMr4jUA&s",alt:"Desert",category:"mountains",liked:false,likes:21},
    {id:5,url:"https://img.freepik.com/free-photo/sunset-with-sea-beach_74190-3835.jpg?semt=ais_hybrid&w=740&q=80",alt:"Ocean",category:"sea",liked:true,likes:15}
  ];

  let currentImageIndex=-1,filteredImages=[];
  const galleryGrid=document.getElementById('gallery-grid');
  const lightboxOverlay=document.getElementById('lightbox-overlay');
  const lightboxImg=document.getElementById('lightbox-img');
  const lightboxCaption=document.getElementById('lightbox-caption');
  const filterButtons=document.querySelectorAll('.filter-button');
  const themeToggle=document.getElementById('theme-toggle');
  const html=document.documentElement;
  const likeIcon=document.getElementById('like-icon');
  const likeCount=document.getElementById('like-count');

  document.addEventListener('DOMContentLoaded',()=>{
    lucide.createIcons();
    const currentTheme=localStorage.getItem('theme');
    if(currentTheme==='light') html.classList.remove('dark');
    else if(currentTheme==='dark') html.classList.add('dark');
    else if(window.matchMedia('(prefers-color-scheme: dark)').matches) html.classList.add('dark');

    themeToggle.addEventListener('click',()=>{
      if(html.classList.contains('dark')){ html.classList.remove('dark'); localStorage.setItem('theme','light'); }
      else{ html.classList.add('dark'); localStorage.setItem('theme','dark'); }
    });

    renderGallery('all');
    filterButtons.forEach(button=>{
      button.addEventListener('click',()=>{
        const filter=button.getAttribute('data-filter');
        filterButtons.forEach(btn=>btn.classList.remove('active'));
        button.classList.add('active');
        renderGallery(filter);
      });
    });
  });

  const renderGallery=(filter)=>{
    filteredImages=imageData.filter(img=>filter==='all'||img.category===filter);
    galleryGrid.innerHTML='';
    filteredImages.forEach((img,index)=>{
      const item=document.createElement('div');
      item.className='gallery-item';
      item.setAttribute('data-index',index);
      item.innerHTML=`<img src="${img.url}" alt="${img.alt}" loading="lazy">`;
      item.addEventListener('click',(e)=>{
        openLightbox(parseInt(e.currentTarget.getAttribute('data-index')));
      });
      galleryGrid.appendChild(item);
    });
  };

  const openLightbox=(index)=>{
    currentImageIndex=index;
    const img=filteredImages[index];
    lightboxImg.src=img.url; lightboxImg.alt=img.alt;
    lightboxCaption.textContent=img.alt;
    updateLikeButton(img);
    lightboxOverlay.classList.remove('hidden');
    setTimeout(()=>{ lightboxOverlay.classList.add('opacity-100'); },10);
    document.body.style.overflow='hidden';
  };

  const closeLightbox=(e)=>{
    const target=e?.target;
    if(!e||target.id==='lightbox-overlay'||target.closest('#close-btn')){
      lightboxOverlay.classList.remove('opacity-100');
      setTimeout(()=>{ lightboxOverlay.classList.add('hidden'); document.body.style.overflow=''; },300);
    }
  };

  const navigateLightbox=(dir,e)=>{
    e.stopPropagation();
    let newIndex=currentImageIndex+dir;
    if(newIndex>=filteredImages.length)newIndex=0;
    else if(newIndex<0)newIndex=filteredImages.length-1;
    lightboxImg.style.opacity='0.1';
    setTimeout(()=>{ openLightbox(newIndex); lightboxImg.style.opacity='1'; },100);
  };

  const updateLikeButton=(img)=>{
    likeCount.textContent=img.likes;
    if(img.liked){ likeIcon.classList.add('fill-red-400','stroke-red-400','scale-110'); likeIcon.classList.remove('fill-transparent','stroke-white'); }
    else{ likeIcon.classList.add('fill-transparent','stroke-white','scale-100'); likeIcon.classList.remove('fill-red-400','stroke-red-400','scale-110'); }
  };

  const handleLike=(e)=>{
    e.stopPropagation();
    if(currentImageIndex===-1)return;
    const img=filteredImages[currentImageIndex];
    if(img.liked){ img.likes--; img.liked=false; } else { img.likes++; img.liked=true; }
    updateLikeButton(img);
  };

  document.addEventListener('keydown',(e)=>{
    if(!lightboxOverlay.classList.contains('hidden')){
      if(e.key==='ArrowRight') navigateLightbox(1,e);
      else if(e.key==='ArrowLeft') navigateLightbox(-1,e);
      else if(e.key==='Escape') closeLightbox(e);
    }
  });