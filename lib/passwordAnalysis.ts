export interface PasswordAnalysis {
  length: number;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumbers: boolean;
  hasSpecial: boolean;
  entropy: number;
  crackTime: string;
  strength: "empty" | "weak" | "medium" | "strong" | "very-strong";
  strengthPercent: number;
  suggestions: string[];
}

export function analyzePassword(password: string): PasswordAnalysis {
  const length = password.length;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  let charsetSize = 0;
  if (hasLowercase) charsetSize += 26;
  if (hasUppercase) charsetSize += 26;
  if (hasNumbers) charsetSize += 10;
  if (hasSpecial) charsetSize += 33;

  const entropy = length > 0 ? Math.round(length * Math.log2(Math.max(charsetSize, 1))) : 0;
  const crackTime = estimateCrackTime(entropy);

  const suggestions: string[] = [];
  if (length < 12) suggestions.push("Increase length to at least 12 characters");
  if (length < 16 && length >= 12) suggestions.push("Consider 16+ characters for maximum security");
  if (!hasUppercase) suggestions.push("Add uppercase letters");
  if (!hasLowercase) suggestions.push("Add lowercase letters");
  if (!hasNumbers) suggestions.push("Add numbers");
  if (!hasSpecial) suggestions.push("Use special characters (!@#$%^&*)");

  let score = 0;
  if (length >= 8) score++;
  if (length >= 12) score++;
  if (length >= 16) score++;
  if (hasUppercase) score++;
  if (hasLowercase) score++;
  if (hasNumbers) score++;
  if (hasSpecial) score++;
  if (entropy >= 60) score++;
  if (entropy >= 80) score++;

  let strength: PasswordAnalysis["strength"] = "empty";
  let strengthPercent = 0;
  if (length === 0) {
    strength = "empty";
    strengthPercent = 0;
  } else if (score <= 3) {
    strength = "weak";
    strengthPercent = Math.min(25, (score / 3) * 25);
  } else if (score <= 5) {
    strength = "medium";
    strengthPercent = 25 + ((score - 3) / 2) * 25;
  } else if (score <= 7) {
    strength = "strong";
    strengthPercent = 50 + ((score - 5) / 2) * 25;
  } else {
    strength = "very-strong";
    strengthPercent = 75 + ((score - 7) / 2) * 25;
  }

  return {
    length,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSpecial,
    entropy,
    crackTime,
    strength,
    strengthPercent: Math.min(100, Math.round(strengthPercent)),
    suggestions,
  };
}

function estimateCrackTime(entropy: number): string {
  const guessesPerSecond = 1e10;
  const totalGuesses = Math.pow(2, entropy);
  const seconds = totalGuesses / guessesPerSecond;

  if (seconds < 1) return "Instantly";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 31536000 * 1000) return `${Math.round(seconds / 31536000)} years`;
  if (seconds < 31536000 * 1e6) return `${Math.round(seconds / (31536000 * 1000))}K years`;
  if (seconds < 31536000 * 1e9) return `${Math.round(seconds / (31536000 * 1e6))}M years`;
  return "Billions of years+";
}

export async function checkBreach(password: string): Promise<{ breached: boolean; count: number }> {
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-1", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();

    const prefix = hashHex.slice(0, 5);
    const suffix = hashHex.slice(5);

    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
    if (!response.ok) throw new Error("API error");

    const text = await response.text();
    const lines = text.split("\n");

    for (const line of lines) {
      const [hash, count] = line.split(":");
      if (hash.trim() === suffix) {
        return { breached: true, count: parseInt(count.trim(), 10) };
      }
    }

    return { breached: false, count: 0 };
  } catch {
    return { breached: false, count: 0 };
  }
}
