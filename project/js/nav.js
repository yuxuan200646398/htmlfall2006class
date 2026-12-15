document.querySelector("header").innerHTML=`
<h1 class="sh1">NES RETRO STORE</h1>
    <nav>
        <ul>
            <li><a href="./index.html">Home</a></li>
            <li><a href="./about.html">About</a></li>
            <li><a href="./shop.html">Shop</a></li>
            <li><a href="./contact.html">Contact</a></li>
        </ul>
    </nav>`;
document.querySelector("footer").innerHTML=`
    <p>&copy; 2026 NES Retro Store</p>`;

function buyNow() {
    alert("Thank you for your order! Your NES cartridge will be shipped soon.");
}