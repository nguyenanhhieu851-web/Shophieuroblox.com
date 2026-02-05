const shop = document.getElementById("shop");
const accRoblox = JSON.parse(localStorage.getItem("accRoblox")) || [];

if (accRoblox.length === 0) {
    shop.innerHTML = "<p>Chưa có acc nào.</p>";
}

accRoblox.forEach(acc => {
    shop.innerHTML += `
        <div class="acc">
            <h3>${acc.name}</h3>
            <p>${acc.info || "Acc Roblox chất lượng"}</p>
            <p><b>Giá:</b> ${acc.price}</p>

            <button onclick="buy('${acc.name}')">
                🛒 Mua acc
            </button>
        </div>
    `;
});

function buy(name) {
    alert(
        "Bạn đang mua: " + name +
        "\n\n👉 Vui lòng liên hệ admin qua Zalo để thanh toán qua số sau : 0978153116.\n👉 Acc sẽ được giao sau khi xác nhận."
    );
}
