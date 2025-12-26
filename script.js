const connectBtn = document.getElementById("connectBtn");
const addressSpan = document.getElementById("address");
const networkSpan = document.getElementById("network");
const balanceSpan = document.getElementById("balance");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

connectBtn.addEventListener("click", async () => {
  if (!window.ethereum) {
    showToast("MetaMask tidak ditemukan");
    return;
  }

  // tombol jadi loading
  connectBtn.disabled = true;
  connectBtn.innerHTML = `<div class="spinner"></div> Connecting...`;

  try {
    const provider = new ethers.BrowserProvider(window.ethereum);

    await provider.send("eth_requestAccounts", []);

    const signer = await provider.getSigner();
    const address = await signer.getAddress();
    const network = await provider.getNetwork();
    const balance = await provider.getBalance(address);

    addressSpan.textContent = address;
    networkSpan.textContent = network.name || network.chainId;
    balanceSpan.textContent = ethers.formatEther(balance) + " ETH";

    // tombol jadi connected
    connectBtn.innerHTML = `Connected ✓`;
    connectBtn.style.background = "#16a34a";
    connectBtn.style.boxShadow = "none";

    showToast("Wallet connected successfully!");
  } catch (err) {
    console.error(err);
    showToast("Failed to connect wallet");
    connectBtn.innerHTML = "Connect Wallet";
  } finally {
    connectBtn.disabled = false;
  }
});
