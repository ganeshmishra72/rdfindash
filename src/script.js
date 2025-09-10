const slidbar=document.getElementById('slid-bar');
function handelMenu() {
    slidbar.classList.toggle('hidden');
}
 
function handelTheme() {
     const theme=document.getElementById('root');
     if(theme.className ==='light'){
        document.getElementById('root').className='dark';
     }
     else{
         document.getElementById('root').className='light';
     }
}

