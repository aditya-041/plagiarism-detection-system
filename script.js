// Trie Node
class TrieNode {
  constructor() {
    this.children = {};
    this.isEnd = false;
  }
}

// Trie implementation
class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (let char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }
    node.isEnd = true;
  }

  searchPrefix(prefix) {
    let node = this.root;
    for (let char of prefix) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return true;
  }
}

// Function to check plagiarism
function checkPlagiarism() {
  const text1 = document.getElementById("text1").value.trim().toLowerCase();
  const text2 = document.getElementById("text2").value.trim().toLowerCase();

  if (!text1 || !text2) {
    document.getElementById("result").innerHTML = "⚠️ Please enter text in both boxes.";
    return;
  }

  // Build Trie from ALL substrings of text1
  const trie = new Trie();
  const words1 = text1.split(/\s+/);

  for (let word of words1) {
    for (let i = 0; i < word.length; i++) {
      trie.insert(word.slice(i)); // insert suffixes for substring detection
    }
  }

  // Compare with text2
  const words2 = text2.split(/\s+/);
  let matches = 0;
  let highlighted1 = "";
  let highlighted2 = "";

  // Highlight words in text1
  for (let w of words1) {
    if (words2.some(w2 => trie.searchPrefix(w2) && w2.includes(w))) {
      highlighted1 += `<span class="marked">${w}</span> `;
      matches++;
    } else {
      highlighted1 += w + " ";
    }
  }

  // Highlight words in text2
  for (let w of words2) {
    if (words1.some(w1 => trie.searchPrefix(w1) && w1.includes(w))) {
      highlighted2 += `<span class="marked">${w}</span> `;
    } else {
      highlighted2 += w + " ";
    }
  }

  const similarity = ((matches / words1.length) * 100).toFixed(2);

  // Show results
  document.getElementById("result").innerHTML =
    `🔎 Similarity Score: <b>${similarity}%</b>`;
  document.getElementById("highlight1").innerHTML = highlighted1.trim();
  document.getElementById("highlight2").innerHTML = highlighted2.trim();
}
