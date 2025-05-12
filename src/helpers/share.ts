import { Share } from 'react-native';

interface ShareGroupArgs {
  name: string;
  code: string;
  passcode: number;
}

export const share = () => {
  Share.share({
    message:
      'Hi, I found this app called KidsKat to plan playdates! It works really well! Do you want to give it a try? You can connect with me using my phone number.\nhttps://www.kidskat.net/',
  });
};

export const shareGroup = ({ code, name, passcode }: ShareGroupArgs) => {
  const smile = String.fromCodePoint(0x1f60a); // 😊
  const point = String.fromCodePoint(0x1f539); // 🔹
  const lamp = String.fromCodePoint(0x1f4a1); // 💡

  Share.share({
    message: `Join Our '${name}' Group on KidsKat! ${smile}\nWe've created this group to help us plan playdates and parties.\n${point} Group Code: ${code}\n${point} Pass code: ${passcode}\n${lamp} How to Join: Enter these codes in the KidsKat app.\nHere’s how to get started:\nhttps://www.kidskat.net/more/join-a-group`,
  });
};
