const add = request('./app');

 if(add(2,3) == 5){
    console.log("Test Passed");
    process.exit(0);
 }
 else{
    console.log("test failed");
    process.exit(1);
 }