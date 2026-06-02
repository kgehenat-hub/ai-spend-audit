"use client";

export default function CopyButton() {

  const handleCopy = async () => {

    await navigator.clipboard.writeText(
      window.location.href
    );

    alert("Link copied!");
  };

  return (

    <button
      onClick={handleCopy}
      className="bg-white text-black px-6 py-3 rounded-xl font-semibold"
    >
      Copy Share Link
    </button>
  );
}