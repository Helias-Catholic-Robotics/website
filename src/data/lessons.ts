// Lessons on the Learn Robotics page, in order.
// Each video is a Google Drive file shared as "Anyone with the link can view".
// driveId is the long ID in the Drive link: drive.google.com/file/d/<driveId>/view

export type Lesson = {
  title: string;
  driveId: string;
  links?: { label: string; url: string }[];
};

export const lessons: Lesson[] = [
  {
    title: 'Welcome to Helias Catholic Robotics',
    driveId: '1iq4EWZahQSeP3a449EwLLzK_8eDvE_6H',
    links: [
      { label: '2022 FTC finals match', url: 'https://www.youtube.com/watch?v=_5mmcfukc44&t=91s' },
      { label: 'FIRST vision and mission', url: 'https://www.firstinspires.org/about/vision-and-mission' },
      { label: '2018 Missouri FTC event at Missouri S&T', url: 'https://www.youtube.com/watch?v=qe6I7sCvGqo&t=19247s' },
      { label: 'About FIRST Robotics (2021)', url: 'https://www.youtube.com/watch?v=Jd29kzjclV0' },
    ],
  },
  {
    title: 'Intro to Programming, Part 1',
    driveId: '1l0rCRMQ1bROezNwkqOE2aBW3uapA5h94',
    links: [
      { label: 'Blocks: FTC Sim', url: 'https://ftcsim.org/' },
      { label: 'Blocks: Virtual Robot Simulator', url: 'https://www.vrobotsim.online/programpage.html' },
      { label: 'Python: online compiler', url: 'https://www.onlinegdb.com/online_python_compiler' },
      { label: 'Learn Python: W3Schools', url: 'https://www.w3schools.com/python/' },
      { label: 'Learn Python: GeeksforGeeks', url: 'https://www.geeksforgeeks.org/python-programming-language/' },
    ],
  },
  { title: 'Intro to Programming, Part 2', driveId: '1sIk4RdJqQCxOIP2XDKqdhzHigqaHgdYc' },
  {
    title: 'Intro to Programming, Part 3',
    driveId: '1B6GFZXnqc-tHt_OiCVIi5woT692R2Bi5',
    links: [
      { label: 'AutoHotkey', url: 'https://www.autohotkey.com/' },
      { label: 'Missouri S&T "Mega Miner" AI coding competition', url: 'https://www.youtube.com/watch?v=nlyv_Pwsrw4' },
    ],
  },
  {
    title: 'How to Make a Very Good Robot',
    driveId: '1-7CJUsmrIebDtVZaYy9nsR3EiAQclJOA',
    links: [
      { label: '2022 FTC World Championship finals, match 3', url: 'https://www.youtube.com/watch?v=64euKMI-chs' },
      { label: 'Instagram post', url: 'https://www.instagram.com/p/Cl2I6KnrK93/' },
      { label: 'FTC Rover Ruckus World Championship finals', url: 'https://www.youtube.com/watch?v=z5ZoHmm52w8' },
      { label: 'FTC Cascade Effect world-record run', url: 'https://www.youtube.com/watch?v=wstK4B3WQE0' },
      { label: 'Instagram reel', url: 'https://www.instagram.com/reel/C3dblkEukCU/' },
      { label: 'FTC World Championship finals, match 1', url: 'https://www.youtube.com/watch?v=L8Jnh-mCsDQ' },
      { label: 'Game Manual 0', url: 'https://gm0.org/en/latest/' },
    ],
  },
  { title: 'The Process of Engineering', driveId: '1P8WKc02Hy8yvX2j7KIWHTVml6N7R-1mm' },
  {
    title: 'Chassis Design',
    driveId: '1MVrJh33jZA5Nu4faSHP6ZGoUycqspAkJ',
    links: [
      {
        label: 'Game Manual 0: drivetrain gallery',
        url: 'https://gm0.org/en/latest/docs/common-mechanisms/drivetrains/drivetrain-gallery.html',
      },
    ],
  },
  {
    title: 'Lift Design',
    driveId: '1ZhI3YrMTu8ZN68yeM7nGdmyxNKY2Gl4v',
    links: [{ label: 'CyLiis 19043 robot reveal (2023)', url: 'https://www.youtube.com/watch?v=szGZ6emLUhE&t=39s' }],
  },
  {
    title: 'Intake Design',
    driveId: '1mAY8OZ6lk3uCwCMVmWpl0EY_jhpsaPCL',
    links: [
      { label: 'FTC CENTERSTAGE 300-point world record', url: 'https://www.youtube.com/watch?v=Igq9ZaFYSLs&t=40s' },
      { label: 'FTC Cascade Effect world-record run', url: 'https://www.youtube.com/watch?v=wstK4B3WQE0&t=11s' },
      {
        label: 'Game Manual 0: passive intake claw',
        url: 'https://gm0.org/en/latest/docs/common-mechanisms/passive-intake-claw.html',
      },
    ],
  },
  { title: 'Intro to a Competition Day', driveId: '1MRGJI9PCIHKwehCaI30jlnfUbHskqZcK' },
  {
    title: 'Intro to a Qualifier',
    driveId: '1oPcOG_EknuWR9uW4hBMrtMxt5ILT4STA',
    links: [{ label: 'Illinois FTC State Championship alliance selection', url: 'https://www.youtube.com/watch?v=rrlfGuCJLRs' }],
  },
];
