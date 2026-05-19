let currentTab="all";
const tabActive=["bg-navy","border-navy","text-white"];
const tabInactive=["bg-transparent","text-slate-700","border-state-200","text-black"];

const allContainer=document.getElementById("all_container");
const interviewContainer=document.getElementById("interview-container");
const rejectedContainer=document.getElementById("reject-container")
console.log(allContainer,interviewContainer,rejectedContainer)

// empty state
const emptyState=document.getElementById("empty_state")

function switchTab(tab){

    console.log(tab);
    const tabs=["all","interview","rejected"];

     currentTab=tab;
 


    for (const t of tabs){
        const tabName=document.getElementById("tab_"+t);
        // console.log(tabName)
        if(t===tab){
    
            tabName.classList.remove(...tabInactive);
            tabName.classList.add(...tabActive);
        }else{
            tabName.classList.remove(...tabActive)
            tabName.classList.add(...tabInactive)
        }
    }



    const pages=[allContainer,interviewContainer,rejectedContainer];
    for(const section of pages){
        section.classList.add("hidden")
    }
emptyState.classList.add("hidden")
    if(tab==="all"){
        allContainer.classList.remove("hidden");
        if(allContainer.children.length<1){
            emptyState.classList.remove("hidden")
        }
    }
    else if(tab==="interview"){
        interviewContainer.classList.remove("hidden");
        if(interviewContainer.children.length<1){
            emptyState.classList.remove("hidden")
        }
    }else{
        rejectedContainer.classList.remove("hidden");
        if(rejectedContainer.children.length<1){
            emptyState.classList.remove("hidden");
        }
    }
updateStat()

}

//state update

const totalState=document.getElementById("state_total");
const interviewState=document.getElementById("state_interview")
const rejectedState=document.getElementById("state_rejected");
//totalState.innerText=allContainer.children.length

// available jobs
const  availableState=document.getElementById("available")

switchTab(currentTab);

document.getElementById("jobs_container").addEventListener("click",function(event){
    const clickedElement=event.target;
    const card=clickedElement.closest(".card");

    const parent=card.parentNode;
   const status=card.querySelector(".status")

   // console.log(card);

    //console.log(clickedElement.parentNode.parentNode.parentNode.parentNode)

    if(clickedElement.classList.contains("interview")){
        status.innerText="interview"
        //console.log("interview clicked")
        interviewContainer.appendChild(card);
       // updateStat()
    }
    if(clickedElement.classList.contains("rejected")){
        status.innerText="rejected";

        //console.log("rejected clicked")
        rejectedContainer.appendChild(card)
        //updateStat()
    }
    if(clickedElement.classList.contains("delete")){
       parent.removeChild(card)
       //updateStat()
    }
     updateStat() 
})
function updateStat(){
//    totalState.innerText=allContainer.children.length;
//    interviewState.innerText=interviewContainer.children.length;
//   rejectedState.innerText=rejectedContainer.children.length;

  const counts={
    all:allContainer.children.length,
    interview:interviewContainer.children.length,
    rejected:rejectedContainer.children.length 

  }
  totalState.innerText=counts.all;
  interviewState.innerText=counts.interview;
  rejectedState.innerText=counts.rejected;

  availableState.innerText=counts[currentTab];
  if(counts[currentTab]<1){
    emptyState.classList.remove("hidden");
  }else{
    emptyState.classList.add("hidden")
  }

}
updateStat()