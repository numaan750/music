import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  randomInt,
  timingSafeEqual,
} from "node:crypto";

const uppercase = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const lowercase = "abcdefghijkmnpqrstuvwxyz";
const digits = "23456789";
const allCharacters = uppercase + lowercase + digits;
const colors = ["#32105f", "#6b15c6", "#261c35", "#4d2e7d"];
const challengeLifetime = 5 * 60 * 1000;

function chooseCharacter(characters) {
  return characters[randomInt(characters.length)];
}

function createCaptchaImage(answer) {
  const noise = Array.from({ length: 8 }, () => {
    const x1 = randomInt(320);
    const y1 = randomInt(90);
    const x2 = randomInt(320);
    const y2 = randomInt(90);
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#c4b5d8" stroke-width="1"/>`;
  }).join("");

  const characters = [...answer]
    .map((character, index) => {
      const x = 30 + index * 48;
      const y = 55 + randomInt(-7, 8);
      const angle = randomInt(-16, 17);
      const color = colors[randomInt(colors.length)];

      return `<text x="${x}" y="${y}" fill="${color}" transform="rotate(${angle} ${x} ${y})">${character}</text>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="90" viewBox="0 0 320 90"><rect width="320" height="90" rx="12" fill="#f7f4ff"/>${noise}<g font-family="Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="2">${characters}</g></svg>`;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export function createCaptcha() {
  const secret = process.env.CAPTCHA_SECRET;
  if (!secret) {
    throw new Error("CAPTCHA_SECRET is not configured");
  }

  const characters = [
    chooseCharacter(uppercase),
    chooseCharacter(lowercase),
    chooseCharacter(digits),
    ...Array.from({ length: 3 }, () => chooseCharacter(allCharacters)),
  ];

  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(index + 1);
    [characters[index], characters[swapIndex]] = [
      characters[swapIndex],
      characters[index],
    ];
  }

  const answer = characters.join("");
  const iv = randomBytes(12);
  const key = createHash("sha256").update(secret).digest();
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([
    cipher.update(
      JSON.stringify({
        answer,
        expiresAt: Date.now() + challengeLifetime,
      }),
      "utf8",
    ),
    cipher.final(),
  ]);

  return {
    image: createCaptchaImage(answer),
    token: [
      iv.toString("base64url"),
      cipher.getAuthTag().toString("base64url"),
      encrypted.toString("base64url"),
    ].join("."),
  };
}

export function verifyCaptcha(token, answer) {
  const secret = process.env.CAPTCHA_SECRET;
  if (
    !secret ||
    typeof token !== "string" ||
    token.length > 1024 ||
    typeof answer !== "string"
  ) {
    return false;
  }

  const [ivValue, tagValue, encryptedValue, ...extraParts] = token.split(".");
  if (!ivValue || !tagValue || !encryptedValue || extraParts.length > 0) {
    return false;
  }

  const iv = Buffer.from(ivValue, "base64url");
  const tag = Buffer.from(tagValue, "base64url");
  const encrypted = Buffer.from(encryptedValue, "base64url");
  if (iv.length !== 12 || tag.length !== 16 || encrypted.length > 1024) {
    return false;
  }

  const key = createHash("sha256").update(secret).digest();
  let challenge;
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    const payload = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]).toString("utf8");
    challenge = JSON.parse(payload);
  } catch {
    return false;
  }

  if (
    !challenge ||
    typeof challenge !== "object" ||
    typeof challenge.answer !== "string" ||
    typeof challenge.expiresAt !== "number" ||
    challenge.expiresAt < Date.now()
  ) {
    return false;
  }

  const expectedAnswer = Buffer.from(challenge.answer);
  const suppliedAnswer = Buffer.from(answer.trim());

  return (
    expectedAnswer.length === suppliedAnswer.length &&
    timingSafeEqual(expectedAnswer, suppliedAnswer)
  );
}
