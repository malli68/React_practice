// const heading=document.createElement("h1");
// heading.innerHTML="hello world from JS"
// const root = document.getElementById('root')
// root.appendChild(heading);

const heading = React.createElement("div",{id:'heading'},React.createElement("img",{src:'./Image.png',alt:"logo", style:{width:'105px',height:"105px"}},null))

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(heading)

