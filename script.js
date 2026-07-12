const inform = document.querySelectorAll(".im_content");
const img_wrapper = document.querySelector(".img_wrapper")


      inform.forEach(inform => {

            inform.addEventListener("mouseover", ()=> {
                                   
          
                  img_wrapper.style.background = "#fff1 ";
                  inform.style.cursor = " pointer";
                  inform.textContent = " hello word";

                  
            });

            inform.addEventListener("mouseout", ()=> {
                                           
                  img_wrapper.style.background = " rgba(153, 136, 238, 0.07)";
          
                     
            });


            
      });



           


