



const room = [
                    ['','',''],
                    ['','','m'],
                    ['','','+']
             ];


             console.log(room[2].indexOf('m'));
             console.log(room[0]);
             console.log(room.length);
             console.log(room.forEach((spaces)=>{console.log( spaces.length )})); 

             function findM(room){
                    
                    for(let i=0; i< room.length; i++){

                              if(room[i].indexOf('m') != -1 ){
                              let numberArray = i;

                              let objeto =  {
                              index: i,
                              innerIndex:  room[i].indexOf('m')
                               }   
                               return objeto;
                              }; 
                    }

                     }
             
                     console.log(findM(room));

             function checkLength (array){
                    let count= 0;
                    
                    array.forEach((items)=>{


                    if(items.length === array[0].length){
                          count +=  1;
                    };
                   
                    })

                    if( count < room.length ){

                             
                              alert("The matrix is wrong")
                              console.log("nope")
                               return false
                    }else{
                              return true
                    }
                         
             };

              console.log(checkLength(room));


              function canMouseEat(direction, room){
              
                    let directionNormal = direction.toLowerCase().trim("");

                    if(checkLength(room)=== true){
                         
                        if(directionNormal === 'up' ){
                             if(room){
                              
                             }
                        }      



                    }


              };