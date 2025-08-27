const translations = {
  ar: {login:"تسجيل الدخول",username:"اسم المستخدم",password:"كلمة المرور",loginBtn:"دخول",register:"تسجيل",suppliers:"الموردين",customers:"العملاء",sales:"المبيعات",purchases:"المشتريات",payments:"الدفعات",inventory:"المخازن",reports:"التقارير"},
  en: {login:"Login",username:"Username",password:"Password",loginBtn:"Login",register:"Register",suppliers:"Suppliers",customers:"Customers",sales:"Sales",purchases:"Purchases",payments:"Payments",inventory:"Inventory",reports:"Reports"},
  fr: {login:"Connexion",username:"Nom d'utilisateur",password:"Mot de passe",loginBtn:"Se connecter",register:"S'inscrire",suppliers:"Fournisseurs",customers:"Clients",sales:"Ventes",purchases:"Achats",payments:"Paiements",inventory:"Stock",reports:"Rapports"}
};
function changeLang(lang){
  document.getElementById("login-title").innerText=translations[lang].login;
  document.getElementById("username").placeholder=translations[lang].username;
  document.getElementById("password").placeholder=translations[lang].password;
  document.getElementById("login-btn").innerText=translations[lang].loginBtn;
  document.getElementById("register-title").innerText=translations[lang].register;
  document.getElementById("new-username").placeholder=translations[lang].username;
  document.getElementById("new-password").placeholder=translations[lang].password;
  document.getElementById("register-btn").innerText=translations[lang].register;
  document.getElementById("menu-suppliers").innerHTML="👥<br>"+translations[lang].suppliers;
  document.getElementById("menu-customers").innerHTML="🧑‍💼<br>"+translations[lang].customers;
  document.getElementById("menu-sales").innerHTML="💰<br>"+translations[lang].sales;
  document.getElementById("menu-purchases").innerHTML="🛒<br>"+translations[lang].purchases;
  document.getElementById("menu-payments").innerHTML="💳<br>"+translations[lang].payments;
  document.getElementById("menu-inventory").innerHTML="📦<br>"+translations[lang].inventory;
  document.getElementById("menu-reports").innerHTML="📊<br>"+translations[lang].reports;
}
if(!localStorage.getItem("users")){
  localStorage.setItem("users", JSON.stringify([{username:"admin",password:"admin123"}]));
}
function login(){
  let u=document.getElementById("username").value;
  let p=document.getElementById("password").value;
  let users=JSON.parse(localStorage.getItem("users"));
  let user=users.find(x=>x.username===u && x.password===p);
  if(user){ document.getElementById("login-container").style.display="none"; document.getElementById("app-container").style.display="block"; }
  else{ alert("خطأ في الدخول!"); }
}
function showRegister(){ document.getElementById("login-container").style.display="none"; document.getElementById("register-container").style.display="block"; }
function showLogin(){ document.getElementById("register-container").style.display="none"; document.getElementById("login-container").style.display="block"; }
function registerUser(){
  let u=document.getElementById("new-username").value;
  let p=document.getElementById("new-password").value;
  let users=JSON.parse(localStorage.getItem("users"));
  if(users.find(x=>x.username===u)){ alert("المستخدم موجود"); return; }
  users.push({username:u,password:p});
  localStorage.setItem("users", JSON.stringify(users));
  alert("تم التسجيل"); showLogin();
}
window.onload=()=>changeLang("ar");