const paths = {
  tooth: "M12 6C10 4 5 4 5 9c0 4 1.500 5 2 8.500.4 3 2.600 3 3 0C10.300 15 13.700 15 14 17.500c.4 3 2.600 3 3 0C17.500 14 19 13 19 9c0-5-5-5-7-3Z",
  care: "M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20ZM12 10v6M9 13h6",
  training: "M12 6.5C10 5 7 4.500 3.500 4.500v13C7 17.500 10 18 12 19.500c2-1.500 5-2 8.500-2v-13C17 4.500 14 5 12 6.500Zm0 0v13",
  scholarship: "M2.500 9.500 12 5l9.500 4.500L12 14 2.500 9.500ZM6.500 11.500V16c1.500 1.500 3.500 2 5.500 2s4-.5 5.500-2v-4.500M21.500 9.500V15",
  village: "M3 11.500 12 4l9 7.500M5.500 9.500V20h13V9.500M10 20v-5.500h4V20",
  flag: "M5 21V4h12l-2 4 2 4H5",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6.5m2 3a6 6 0 0 1 3 6",
  heart: "M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.400 12 20 12 20Z",
  seal: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.500-1L7 21l5-2.500L17 21l-1.500-7",
};

export default function Icon({ name, className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
