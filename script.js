let currentUser = "";
let captchaPassed = false;

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("請輸入帳號密碼");
        return;
    }

    if (!captchaPassed) {
        alert("請先完成圖片驗證");
        return;
    }

    currentUser = username;
    alert("登入成功：" + username);
}

function addPost() {
    if (currentUser === "") {
        alert("請先登入");
        return;
    }

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;
    const postList = document.getElementById("post-list");

    const postDiv = document.createElement("div");
    postDiv.className = "post";

    postDiv.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
        <small>
            發文者：
            <button onclick="viewProfile('${currentUser}')">${currentUser}</button>
        </small>
        <br><br>
        <button onclick="likePost(this)">❤️ 按讚</button>
        <span>0</span>
        <button onclick="deletePost(this)">🗑️ 刪除貼文</button>
    `;

    postList.prepend(postDiv);

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

function likePost(button) {
    const span = button.nextElementSibling;
    let count = Number(span.innerText);
    count++;
    span.innerText = count;
}

function checkCaptcha(isCat) {
    if (isCat) {
        captchaPassed = true;
        alert("驗證成功");
    } else {
        captchaPassed = false;
        alert("錯誤，這不是貓咪");
    }
}

function deletePost(button) {
    const post = button.parentElement;
    const check = confirm("確定要刪除這篇貼文嗎？");

    if (check) {
        post.remove();
    }
}

function viewProfile(username) {
    document.getElementById("profile-name").innerText =
        "這是 " + username + " 的個人頁面";
}