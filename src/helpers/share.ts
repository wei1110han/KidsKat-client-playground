import { Share } from 'react-native';

export const share = () => {
  Share.share(
    {
      message:
        'Hi, I found this app called KidsKat to plan playdates! It works really well! Do you want to give it a try? You can connect with me using my phone number.\nhttps://www.kidskat.net/',
    },
    {
      subject: "Let's plan playdates for the kids",
    },
  );
};
