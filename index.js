"use strict";
let body = document.getElementsByTagName("body");
if (!document.body)
    throw new Error("找不到 body");
let parentUl = document.getElementById("parentUl");
if (!parentUl)
    throw new Error("找不到parentUl");
//新增學生
let sureButton = document.createElement("button");
sureButton.innerText = "確定學生名";
document.body.appendChild(sureButton);
let inputStuName = document.createElement("input");
document.body.appendChild(inputStuName);
sureButton.addEventListener("click", function (event) {
    if (!parentUl)
        throw new Error("找不到parentUl");
    let stu = document.createElement('li');
    parentUl.appendChild(stu);
    let childUl = document.createElement("ul");
    stu.appendChild(childUl);
    let nameLi = document.createElement("li");
    nameLi.innerText = `學生名稱:${inputStuName.value}`;
    childUl.appendChild(nameLi);
    let soure = document.createElement("input");
    soure.value = "分數:";
    let soureLi = document.createElement("li");
    childUl.appendChild(soureLi);
    soureLi.appendChild(soure);
    let commentsTextArea = document.createElement("textarea");
    commentsTextArea.value = "說明";
    let commentsTextAreaLi = document.createElement("li");
    childUl.appendChild(commentsTextAreaLi);
    commentsTextAreaLi.appendChild(commentsTextArea);
    inputStuName.value = "";
});
window.addEventListener("beforeunload", function () {
    if (!parentUl)
        throw new Error("找不到 parentUl");
    parentUl.querySelectorAll('input,textarea').forEach(el => {
        if (el instanceof HTMLInputElement)
            el.setAttribute("value", el.value);
        else if (el instanceof HTMLTextAreaElement)
            el.innerHTML = el.value;
    });
    localStorage.setItem("stuData", parentUl.innerHTML);
});
let loadLocalStorageHtml = localStorage.getItem("stuData");
if (loadLocalStorageHtml) {
    if (!parentUl)
        throw new Error("找不到 parentUl");
    parentUl.innerHTML = loadLocalStorageHtml;
}
let remove_btn = document.getElementById("remove");
if (!remove_btn)
    throw new Error("找不到remove_btn");
remove_btn.addEventListener("click", function () {
    localStorage.clear();
});
//# sourceMappingURL=index.js.map