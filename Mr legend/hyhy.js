 student1={
    name:"Eri",
    age:20,
     grade:"B",
    talk:function(){
        console.log("hello world")
    }
}

student1["grade"]='C'
student1["class"]="SS2"
console.log(student1["name"])
console.log(student1.age)
console.log(student1["grade"])
console.log(student1.class)
student1.talk()