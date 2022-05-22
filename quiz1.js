function start(){

    document.getElementById("question1").style.display = "none";
    document.getElementById("question2").style.display = "none";
    document.getElementById("question3").style.display = "none";
    document.getElementById("question4").style.display = "none";
    document.getElementById("question5").style.display = "none";
}

function startQuiz1() {
    
    window.location.reload();
    document.querySelector('.Quiz Start Again').addEventListener('click', function(){
      window.location.reload();
      return false ;
    });
  }


function startQuiz() {
    document.getElementById("intro").style.display = "none";
    document.getElementById("question1").style.display = "inline-block";
    document.getElementById("question2").style.display = "none";
    document.getElementById("question3").style.display = "none";
    document.getElementById("question4").style.display = "none";
    document.getElementById("question5").style.display = "none";
    

  }
  
  function question2() {
    document.getElementById("question1").style.display = "none";
    document.getElementById("question2").style.display = "inline-block";
    document.getElementById("question3").style.display = "none";
    document.getElementById("question4").style.display = "none";
    document.getElementById("question5").style.display = "none";
  }


  function question3() {
    document.getElementById("question2").style.display = "none";
    document.getElementById("question3").style.display = "inline-block";
    document.getElementById("question1").style.display = "none";
    document.getElementById("question4").style.display = "none";
    document.getElementById("question5").style.display = "none";
  }
  
  function question4() {
    document.getElementById("question2").style.display = "none";
    document.getElementById("question4").style.display = "inline-block";
    document.getElementById("question3").style.display = "none";
    document.getElementById("question1").style.display = "none";
    document.getElementById("question5").style.display = "none";
  }
  
  function question5() {
    document.getElementById("question2").style.display = "none";
    document.getElementById("question5").style.display = "inline-block";
    document.getElementById("question3").style.display = "none";
    document.getElementById("question4").style.display = "none";
    document.getElementById("question1").style.display = "none";
  }
  
  
  
  function results() {
    
    calculateResults()
    
    document.getElementById("question5").style.display = "none";
    document.getElementById("results").style.display = "inline-block";
    
  }
  
  
  /**
   * calculates and displays the results
   */
  function calculateResults() {
    const radios = document.querySelectorAll('input[name="quest1"]');
    let q1Value;
  for (const rb of radios) {
      if (rb.checked) {
          q1Value = rb.value;
          break;
      }
  }
    

    const radios1 = document.querySelectorAll('input[name="quest2"]');
    let q2Value;
  for (const rb of radios1) {
      if (rb.checked) {
          q2Value = rb.value;
          break;
      }
  }
const radios2 = document.querySelectorAll('input[name="quest3"]');
let q3Value;
for (const rb of radios2) {
    if (rb.checked) {
        q3Value = rb.value;
        break;
    }
}
     const radios3 = document.querySelectorAll('input[name="quest4"]');
     let q4Value;
     for (const rb of radios3) {
         if (rb.checked) {
             q4Value = rb.value;
             break;
         }
     }
    const radios4 = document.querySelectorAll('input[name="quest5"]');
    let q5Value;
  for (const rb of radios4) {
      if (rb.checked) {
          q5Value = rb.value;
          break;
      }
  }

    
    let  total = Number(q1Value) + Number(q2Value)  + Number(q3Value)  + Number(q4Value)+ Number(q5Value);
     
    let result = total/5;

    if (result >9) {
        msg = "well done";
      } else if (result >= 7) {
        msg = " you did well";
      } else {
        msg = "Please work hard";
      }
    
        document.getElementById("result").innerHTML = msg;
        
        
        
    } 
   
  


