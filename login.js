function saveUser(){
    let file=document.getElementById("img").files[0];
    let reader=new FileReader();

    reader.onload=function(){
        let user={
            name:document.getElementById("name").value,
            phone:document.getElementById("phone").value,
            address:document.getElementById("address").value,
            image:reader.result
        };

        localStorage.setItem("user",JSON.stringify(user));
        window.location.href="index.html";
    };

    if(file) reader.readAsDataURL(file);
}