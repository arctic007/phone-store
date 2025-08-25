   function message(){
    var Name = document.getElementById('name');
    var email = document.getElementById('emaill');
    var msg = document.getElementById('msg');
    const success = document.getElementById('success');
    const empty = document.getElementById('empty');

    if(Name.value === '' || emaill.value === '' || msg.value === ''){
        empty.style.display = 'block';
    }
//time out of 2 seconds if message is displayed 
    else{
        setTimeout(() => {
            Name.value = '';
            emaill.value = '';
            msg.value = '';
        }, 2000);

        success.style.display = 'block';
    }

//time out of 2 seconds if message is displayed 
    setTimeout(() => {
        empty.style.display = 'none';
        success.style.display = 'none';
    }, 2000);
}