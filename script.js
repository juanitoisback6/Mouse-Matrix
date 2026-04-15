



const room = [
                    ['','',''],
                    ['','','m'],
                    ['','','*']
             ];

const room2=[

                    ['','','',''],
                    ['','m','*',''],
                    ['','','',''],
                    ['','','','*']
] 


             console.log(typeof(room[1][4]));
              console.log(room[1][2]);
             console.log(room[2].indexOf('*'));
             console.log(room.length);
             console.log(room.forEach((spaces)=>{console.log( spaces.length )})); 



       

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

                    //This function to search where is m and return an object with the info
             function findM(room){
                    
          for(let i=0; i< room.length; i++){

                              if(room[i].indexOf('m') != -1 ){
                      

                              let objeto =  {
                              array: i,
                              index:  room[i].indexOf('m')
                               }   
                               return objeto;
                              }; 
                    }

                     }
             
                     console.log(findM(room));

function canMouseEat(direction, room){
              
   let directionNormal = direction.toLowerCase().trim("");
   
          if(checkLength(room)=== true){

                    let objeto = findM(room);     
                    let array=objeto.array;
                    let index= objeto.index
                        if(directionNormal === 'up' ){
                             if( room[array-1][index] === '*'){
                             return true 
                             } else{
                              return false
                             }
                        } else if(directionNormal === 'down'){
                    if( room[array+1][index] === '*'){
                             return true 
                             } else{
                              return false
                             }
                        }else if(directionNormal === 'right'){
                    if( room[array][index+1] === '*'){
                             return true 
                             } else{
                              return false
                             }
                        }else if(directionNormal === 'left'){
                    if( room[array][index-1] === '*'){
                             return true 
                             } else{
                              return false
                             }
                        }

                    }


              };

              console.log(canMouseEat('right', room2));
