// Single data source for the sidebar and the content section.
const topics = [
  {
    id: "task1",
    group: "Intermediate",
    title: "Debounce race condition",
    heading: "Task1: react debounce race condition",
    links: [
      { label: "react debounce race condition", url: "./topics/react_machine_coding_debounce_round.html" },
      { label: "react reactRendering explaination with primitive and non primitve value", url: "./topics/reactRendering.md" },
    ],
  },
  {
    id: "task2",
    group: "Intermediate",
    title: "Debounce with useDebounce hook",
    heading: "Task2: Debounce with useDebounce hook",
    links: [
      { label: "Debounce with useDebounce hook", url: "./topics/react_machine_coding_debounce_useDebounce.html" },
    ],
  },
  {
    id: "task2.1",
    group: "Intermediate",
    title: "Debounce with useRe + useCallback function.",
    heading: "Task2.1: Debounce with useRef + useCallback",
    links: [
      { label: "Debounce with useRef + useCallback", url: "./topics/debounce_useRef_useCallback_no_useState.html" },
    ],
  },
  {
    id: "task3",
    group: "Intermediate",
    title: "Autocomplete feature with defined array list",
    heading: "Task3: Autocomplete feature with defined array list",
    links: [
      { label: "Autocomplete feature with defined array list", url: "./topics/react_machine_coding_autocomplete.html" },
    ],
  },
  {
    id: "task4",
    group: "Intermediate",
    title: "Autocomplete feature with api call",
    heading: "Task4: Autocomplete feature with api call",
    links: [
      { label: "Autocomplete feature with api call", url: "./topics/react_machine_coding_autocomplete_api.html" },
    ],
  },
  {
    id: "task5",
    group: "Intermediate",
    title: "react machine coding infinite scrolling",
    heading: "Task5: infinite scrolling",
    links: [
      { label: "infinite scrolling", url: "./topics/infinite-scrolling-intersection-observer-machine-coding-notes.html" },
      { label: "what is IntersectionObserver?", url: "./topics/intersection-observer-interview-notes.html" },
    ],
  },
  {
    id: "task6",
    group: "Intermediate",
    title: "pagination",
    heading: "Task6 :pagination",
    links: [
      { label: "pagination from serverside", url: "./topics/pagination-frontend-backend-dummyjson-machine-coding.html" },
      { label: "pagination frontendside", url: "./topics/frontend-pagination-machine-coding-round-notes.html" },
    ],
  },
  {
    id: "task7",
    group: "Intermediate",
    title: "virutaliation",
    heading: "Task7 : virutaliation",
    links: [
      { label: "virutaliation or windowing", url: "./topics/virtualization-machine-coding-round-notes.html" },
    ],
  },
  {
    id: "task8",
    group: "Intermediate",
    title: "Lazy loading + code spliting",
    heading: "Task8: Lazy loading + code spliting",
    links: [
      { label: "Lazy loading + code spliting", url: "./topics/lazy-loading-code-splitting-machine-coding-notes.html" },
    ],
  },
  {
    id: "task9",
    group: "Intermediate",
    title: "Drag and Drop",
    heading: "Task9: Drag and Drop",
    links: [
      { label: "Drag and Drop", url: "./topics/react-drag-drop-machine-coding.html" },
    ],
  },
  {
    id: "task10",
    group: "Intermediate",
    title: "Throttling",
    heading: "Task10: react throttling machine coding",
    links: [
      { label: "react throttling machine coding", url: "./topics/react_throttling_machine_coding.html" },
    ],
  },
  {
    id: "task11",
    group: "Intermediate",
    title: "multi step form",
    heading: "Task11: react multi step form machine coding",
    links: [
      { label: "react multi step form machine coding", url: "./topics/react_multi_step_form_machine_coding.html" },
    ],
  },
  {
    id: "task12",
    group: "Intermediate",
    title: "file upload",
    heading: "Task12: react file upload machine coding guide",
    links: [
      { label: "react file upload machine coding guide", url: "./topics/react_file_upload_machine_coding_guide.html" },
    ],
  },
  {
    id: "task13",
    group: "Intermediate",
    title: "optimistic ui",
    heading: "Task13: react optimistic ui machine coding guide",
    links: [
      { label: "react optimistic ui machine coding guide", url: "./topics/react_optimistic_ui_machine_coding_guide.html" },
    ],
  },
  {
    id: "task14",
    group: "Intermediate",
    title: "undo redo",
    heading: "task14: react undo redo machine coding guide",
    links: [
      { label: "react undo redo machine coding guide", url: "./topics/react_undo_redo_machine_coding_guide.html" },
    ],
  },
  {
    id: "task15",
    group: "Intermediate",
    title: "tree view",
    heading: "task15: react tree view machine coding guide",
    links: [
      { label: "react tree view machine coding guide", url: "./topics/react_tree_view_machine_coding_guide.html" },
    ],
  },
  {
    id: "task16",
    group: "Intermediate",
    title: "custom usefetch",
    heading: "task16: react custom usefetch machine coding guide",
    links: [
      { label: "react custom usefetch machine coding guide", url: "./topics/react_custom_usefetch_machine_coding_guide.html" },
    ],
  },
  {
    id: "task17",
    group: "Intermediate",
    title: "nested comments",
    heading: "task17: react nested comments machine coding guide",
    links: [
      { label: "react nested comments machine coding guide", url: "./topics/react_nested_comments_machine_coding_guide.html" },
    ],
  },
  {
    id: "task18",
    group: "Intermediate",
    title: "shopping cart",
    heading: "task18: react shopping cart machine coding guide",
    links: [
      { label: "react shopping cart machine coding guide", url: "./topics/shopping-cart-machine-coding-guide.html" },
    ],
  },
  {
    id: "task19",
    group: "Intermediate",
    title: "custom useLocalStorage",
    heading: "task19: react custom useLocalStorage machine coding guide",
    links: [
      { label: "react custom useLocalStorage machine coding guide", url: "./topics/custom-useLocalStorage-machine-coding-guide.html" },
    ],
  },
  {
    id: "task20",
    group: "Intermediate",
    title: "custom usePrevious",
    heading: "task20: react custom usePrevious machine coding guide",
    links: [
      { label: "react custom usePrevious machine coding guide", url: "./topics/custom-usePrevious-machine-coding-guide.html" },
    ],
  },
  {
    id: "task21",
    group: "easy",
    title: "Counter",
    heading: "task21: react counter machine coding",
    links: [
      { label: "react counter machine coding", url: "./topics/react_counter_machine_coding.html" },
    ],
  },
  {
    id: "task22",
    group: "easy",
    title: "Todo list",
    heading: "task22: react todo list machine coding",
    links: [
      { label: "react todo list machine coding", url: "./topics/react_todo_list_machine_coding.html" },
    ],
  },
  {
    id: "task23",
    group: "easy",
    title: "Search/filter",
    heading: "task23: react search filter machine coding",
    links: [
      { label: "react search filter machine coding", url: "./topics/react_search_filter_machine_coding.html" },
    ],
  },
  {
    id: "task24",
    group: "easy",
    title: "Tabs",
    heading: "task24:react tabs machine coding",
    links: [
      { label: "react tabs machine coding", url: "./topics/react_tabs_machine_coding.html" },
    ],
  },
  {
    id: "task25",
    group: "easy",
    title: "Accordion",
    heading: "task25:react accordion machine coding",
    links: [
      { label: "react accordion machine coding", url: "./topics/react_accordion_machine_coding.html" },
    ],
  },
  {
    id: "task26",
    group: "easy",
    title: "Dropdown",
    heading: "task26: react machine coding dropdown guide",
    links: [
      { label: "react machine coding dropdown guide", url: "./topics/react_machine_coding_dropdown_guide.html" },
    ],
  },
  {
    id: "task26.1",
    group: "easy",
    title: "Form validation",
    heading: "task26.1: react machine form validation",
    links: [
      { label: "react machine form validation", url: "./topics/Form_Validation_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task27",
    group: "easy",
    title: "Countdown timer",
    heading: "task27: react machine coding countdown timer guide",
    links: [
      { label: "react machine coding countdown timer guide", url: "./topics/react_machine_coding_countdown_timer_guide.html" },
    ],
  },
  {
    id: "task28",
    group: "easy",
    title: "Stopwatch",
    heading: "task28: react stopwatch machine coding",
    links: [
      { label: "react stopwatch machine coding", url: "./topics/react_stopwatch_machine_coding.html" },
    ],
  },
  {
    id: "task29",
    group: "easy",
    title: "Password strength indicator",
    heading: "task29: react password strength indicator machine coding",
    links: [
      { label: "react password strength indicator machine coding", url: "./topics/Password_Strength_Indicator_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task30",
    group: "easy",
    title: "Modal",
    heading: "task30: react modal machine coding",
    links: [
      { label: "react modal machine coding", url: "./topics/react_modal_machine_coding.html" },
      { label: "react modal machine coding", url: "./topics/Modal_CreatePortal_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task31",
    group: "🔴 Must Learn",
    title: "OTP Input Machine Coding React",
    heading: "task31: react OTP_Input_Machine_Coding_React",
    links: [
      { label: "OTP_Input_Machine_Coding_React", url: "./topics/OTP_Input_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task32",
    group: "🔴 Must Learn",
    title: "Image Carousel Machine Coding React",
    heading: "task32: react Image_Carousel_Machine_Coding_React",
    links: [
      { label: "Image_Carousel_Machine_Coding_React", url: "./topics/Image_Carousel_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task33",
    group: "🔴 Must Learn",
    title: "Star Rating Machine Coding React",
    heading: "task33: react Star_Rating_Machine_Coding_React",
    links: [
      { label: "Star_Rating_Machine_Coding_React", url: "./topics/Star_Rating_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task34",
    group: "🔴 Must Learn",
    title: "Toast Notification Machine Coding React",
    heading: "task34: react Toast_Notification_Machine_Coding_React",
    links: [
      { label: "Toast_Notification_Machine_Coding_React", url: "./topics/Toast_Notification_Machine_Coding_React.html" },
      { label: "Modified code of Toaster", url: "./topics/new_toaster_code.md" },
    ],
  },
  {
    id: "task35",
    group: "🔴 Must Learn",
    title: "Tic Tac Toe Machine Coding React",
    heading: "task35: react Tic_Tac_Toe_Machine_Coding_React",
    links: [
      { label: "Tic_Tac_Toe_Machine_Coding_React", url: "./topics/Tic_Tac_Toe_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task36",
    group: "🔴 Must Learn",
    title: "Calendar Machine Coding React",
    heading: "task36: react Calendar_Machine_Coding_React",
    links: [
      { label: "Calendar_Machine_Coding_React", url: "./topics/Calendar_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task37",
    group: "🔴 Must Learn",
    title: "Checkbox Tree Machine Coding React",
    heading: "task37: react Checkbox_Tree_Machine_Coding_React",
    links: [
      { label: "Checkbox_Tree_Machine_Coding_React", url: "./topics/Checkbox_Tree_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task38",
    group: "🔴 Must Learn",
    title: "Kanban Board Machine Coding React",
    heading: "task38: react Kanban_Board_Machine_Coding_React",
    links: [
      { label: "Kanban_Board_Machine_Coding_React", url: "./topics/Kanban_Board_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task39",
    group: "🔴 Must Learn",
    title: "File Explorer Machine Coding React",
    heading: "task39: react File_Explorer_Machine_Coding_React",
    links: [
      { label: "File_Explorer_Machine_Coding_React", url: "./topics/File_Explorer_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task40",
    group: "🔴 Must Learn",
    title: "Responsive Navbar Machine Coding React",
    heading: "task40: react Responsive_Navbar_Machine_Coding_React",
    links: [
      { label: "Responsive_Navbar_Machine_Coding_React", url: "./topics/Responsive_Navbar_Machine_Coding_React.html" },
    ],
  },
  {
    id: "task41",
    group: "Next level",
    title: "Progress Bar",
    heading: "task41: Progress Bar",
    links: [
      { label: "Progress Bar", url: "./topics/progress_bar_machine_coding_round.html" },
    ],
  },
  {
    id: "task42",
    group: "Next level",
    title: "Theme Toggle / Dark Mode",
    heading: "task42: Theme Toggle / Dark Mode",
    links: [
      { label: "Theme Toggle / Dark Mode", url: "./topics/theme_toggle_dark_mode_machine_coding_round.html" },
    ],
  },
  {
    id: "task43",
    group: "Next level",
    title: "Context Menu",
    heading: "task43: Context Menu",
    links: [
      { label: "Context Menu", url: "./topics/context_menu_machine_coding_round.html" },
    ],
  },
  {
    id: "task44",
    group: "Next level",
    title: "Tooltip / Popover",
    heading: "task44: Tooltip / Popover",
    links: [
      { label: "Tooltip / Popover", url: "./topics/tooltip_popover_machine_coding_round.html" },
    ],
  },
  {
    id: "task45",
    group: "Next level",
    title: "Chips Input",
    heading: "task45: Chips Input",
    links: [
      { label: "Chips Input", url: "./topics/chips_input_machine_coding_round.html" },
    ],
  },
  {
    id: "task46",
    group: "Next level",
    title: "Transfer List",
    heading: "task46: Transfer List",
    links: [
      { label: "Transfer List", url: "./topics/transfer_list_machine_coding_round.html" },
    ],
  },
  {
    id: "task47",
    group: "Next level",
    title: "Traffic Light",
    heading: "task47: Traffic Light",
    links: [
      { label: "Traffic Light", url: "./topics/traffic_light_machine_coding_round.html" },
    ],
  },
  {
    id: "task48",
    group: "Next level",
    title: "Dashboard",
    heading: "task48: Dashboard",
    links: [
      { label: "Dashboard", url: "./topics/dashboard_machine_coding_round.html" },
    ],
  },
  {
    id: "task49",
    group: "Next level",
    title: "Chat UI",
    heading: "task49: Chat UI",
    links: [
      { label: "Chat UI", url: "./topics/Chat_UI_Machine_Coding_Task49.html" },
    ],
  },
  {
    id: "task50",
    group: "Next level",
    title: "Email Client",
    heading: "task50: Email Client",
    links: [
      { label: "Email Client", url: "./topics/email_client_machine_coding_round.html" },
    ],
  },
];

const topicList = document.getElementById("topicList");
const heading = document.getElementById("topicHeading");
const linksBox = document.getElementById("topicLinks");

// Build sidebar from the topics array (group labels appear when the group changes)
let lastGroup = null;
topics.forEach(({ id, group, title }) => {
  if (group !== lastGroup) {
    lastGroup = group;
    const label = document.createElement("li");
    label.className = "mt-2 ps-3 text-muted";
    label.innerHTML = `<small>${group}</small>`;
    topicList.appendChild(label);
  }
  const li = document.createElement("li");
  li.className = "nav-item";
  const a = document.createElement("a");
  a.className = "nav-link";
  a.href = `#${id}`;
  a.dataset.topic = id;
  a.textContent = title;
  li.appendChild(a);
  topicList.appendChild(li);
});

// Fill the single content section with the selected topic
function showTopic(topic) {
  topicList.querySelectorAll(".nav-link").forEach((l) => {
    l.classList.toggle("active", l.dataset.topic === topic.id);
  });
  heading.textContent = topic.heading;
  heading.hidden = !topic.heading;
  linksBox.replaceChildren(
    ...topic.links.map(({ label, url }) => {
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.className = "btn btn-primary btn-lg px-4";
      a.textContent = label;
      return a;
    }),
  );
}

function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  showTopic(topics.find((t) => t.id === id) || topics[0]);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
