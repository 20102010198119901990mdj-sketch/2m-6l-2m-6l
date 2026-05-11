
let num = -24;

if (num === "" || num === null){
    console.log('Пустая строка');
}else if(isNaN(num)){
    console.log('Вы ввели буквы, а не число');
}else{
    num = Number(num);

    if(num % 2 === 0){
        console.log('Чётное число');
    }else{
        console.log('Нечётное число');
    }

    if(num > 0){
        console.log('Положительное число');
    }else if(num < 0){
        console.log('Отрицательное число');
    }else{
        console.log('Ноль');
    }
}
