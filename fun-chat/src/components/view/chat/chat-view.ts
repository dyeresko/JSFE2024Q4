import { ChatController } from '../../controller/chat-controller';
import { Router } from '../../router/router';
import { createButton, createElement, createInput, drawButton } from '../../utils/utilities';
import rsLogoPath from '../../assets/logo-rs.svg';
import gitHubLogoPath from '../../assets/github-logo.svg';
import './chat.css';
import { IUserStatus } from '../../models/user';

export class ChatView {
  public main: HTMLElement;
  public router: Router;
  public userList: HTMLUListElement;
  public userListAside: HTMLElement;
  private chatHeader: HTMLElement;
  private userHeader: HTMLElement;
  private chatWindow: HTMLElement;
  private chatMateName: HTMLElement;
  private chatMateStatus: HTMLElement;
  private controller: ChatController;
  private gitHubLink = 'https://github.com/dyeresko';
  private authorName = 'Denis Yeresko';
  private schoolName = 'RSSchool';
  private creationYear = '2025';

  constructor(controller: ChatController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
    this.userList = document.createElement('ul');
    this.userHeader = createElement({
      element: 'h2',
      classes: ['user-header'],
      text: `Welcome ${this.controller.user?.name}!`,
    });
    this.chatHeader = createElement({ element: 'header', classes: ['chat-header'] });
    this.chatMateName = createElement({ element: 'span', classes: ['chat-mate-name'] });
    this.chatMateStatus = createElement({ element: 'span', classes: ['chat-mate-status'] });
    this.userListAside = createElement({ element: 'aside', classes: ['user-list-aside'] });
    this.chatWindow = createElement({ element: 'section', classes: ['chat-window'] });
  }
  public draw(): void {
    document.body.append(this.main);
    this.main.classList.add('chat-main');
    this.main.classList.remove('login-main');
    this.drawHeader();
    this.drawMainContent();
    this.drawFooter();
  }

  public renderUsers(users: IUserStatus[]) {
    for (const user of users) {
      if (user.isLogined) {
        const listItem = createElement({
          element: 'li',
          classes: ['online-list-item', 'list-item'],
          text: user.login,
        });
        listItem.addEventListener('click', () => this.controller.handleListItemClick(listItem));
        this.userList.append(listItem);
        this.userListAside.append(this.userList);
      } else {
        const listItem = createElement({
          element: 'li',
          classes: ['offline-list-item', 'list-item'],
          text: user.login,
        });
        listItem.addEventListener('click', () => this.controller.handleListItemClick(listItem));
        this.userList.append(listItem);
        this.userListAside.append(this.userList);
      }
    }
  }

  public updateUserHeaderText() {
    this.userHeader.textContent = `Welcome ${this.controller.user?.name}!`;
  }

  public drawHeader(): void {
    const headerSection = createElement({ element: 'section', classes: ['header'] });
    this.main.append(headerSection);
    const appName = createElement({
      element: 'h2',
      classes: ['chat-name'],
      text: 'Fun Chat',
    });

    headerSection.append(this.userHeader);
    headerSection.append(appName);
    drawButton(createButton({ classes: ['log-out-button'], parent: headerSection, text: 'Log out' }), () =>
      this.controller.handleLogOutClick()
    );
  }
  public drawFooter(): void {
    const footerSection = createElement({ element: 'section', classes: ['footer'] });
    this.main.append(footerSection);
    const rsLogo = document.createElement('img');
    rsLogo.classList.add('rs-logo');
    rsLogo.src = rsLogoPath;
    const githubLogo = document.createElement('img');
    githubLogo.classList.add('rs-logo');
    githubLogo.src = gitHubLogoPath;
    const logoContainer = createElement({ element: 'div', classes: ['logo-container'] });
    logoContainer.append(rsLogo);
    createElement({
      element: 'h2',
      classes: ['rs-school-header'],
      text: this.schoolName,
      parent: logoContainer,
    });
    const authorName = createElement({
      element: 'h2',
      classes: ['author-name'],
      text: this.authorName,
    });
    const githubProfile = document.createElement('a');
    githubProfile.append(githubLogo);
    githubProfile.href = this.gitHubLink;
    const yearOfCreation = createElement({
      element: 'h2',
      classes: ['year-of-creation'],
      text: this.creationYear,
    });
    footerSection.append(logoContainer);
    footerSection.append(authorName);
    footerSection.append(githubProfile);
    footerSection.append(yearOfCreation);
  }

  private drawMainContent() {
    const mainContainer = createElement({ element: 'section', classes: ['main-section'] });
    const userListAside = this.generateUserListAside();
    mainContainer.append(userListAside);
    this.generateChatWindow();
    mainContainer.append(this.chatWindow);
    this.main.append(mainContainer);
  }

  public updateChatMate() {
    this.chatMateName.textContent = this.controller.currentChatMate;
    this.chatMateStatus.textContent = this.controller.currentChatMateStatus;
    if (this.controller.currentChatMateStatus === 'online') {
      this.chatMateStatus.classList.add('online-chat-mate');
      this.chatMateStatus.classList.remove('offline-chat-mate');
    } else {
      this.chatMateStatus.classList.add('offline-chat-mate');
      this.chatMateStatus.classList.remove('online-chat-mate');
    }
  }

  private generateChatWindow(): HTMLElement {
    this.chatWindow.append(this.chatHeader);
    this.chatHeader.append(this.chatMateName);
    this.chatHeader.append(this.chatMateStatus);
    return this.chatWindow;
  }

  private generateUserListAside(): HTMLElement {
    this.userListAside = createElement({ element: 'aside', classes: ['user-list-aside'] });
    const searchInput = createInput({ type: 'text', classes: ['search-input'], parent: this.userListAside });
    searchInput.addEventListener('input', () => this.controller.handleSearchInput(searchInput.value));
    this.userListAside.append(this.userList);
    return this.userListAside;
  }
}
