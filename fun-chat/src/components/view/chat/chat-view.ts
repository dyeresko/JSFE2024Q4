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
  private controller: ChatController;
  private gitHubLink = 'https://github.com/dyeresko';
  private authorName = 'Denis Yeresko';
  private schoolName = 'RSSchool';
  private githubName = 'dyeresko';
  private creationYear = '2025';

  constructor(controller: ChatController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
    this.userList = document.createElement('ul');
    this.userListAside = createElement({ element: 'aside', classes: ['user-list-aside'] });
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
        this.userList.append(listItem);
        this.userListAside.append(this.userList);
      } else {
        const listItem = createElement({
          element: 'li',
          classes: ['offline-list-item', 'list-item'],
          text: user.login,
        });
        this.userList.append(listItem);
        this.userListAside.append(this.userList);
      }
    }
  }

  public drawHeader(): void {
    const headerSection = createElement({ element: 'section', classes: ['header'] });
    this.main.append(headerSection);
    const userHeader = createElement({
      element: 'h2',
      classes: ['user-header'],
      text: `Welcome ${this.controller.user?.name}!`,
    });
    const appName = createElement({
      element: 'h2',
      classes: ['chat-name'],
      text: 'Fun Chat',
    });

    headerSection.append(userHeader);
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
    this.main.append(mainContainer);
  }

  private generateUserListAside(): HTMLElement {
    this.userListAside = createElement({ element: 'aside', classes: ['user-list-aside'] });
    this.main.append(this.userListAside);
    const searchInput = createInput({ type: 'text', classes: ['search-input'], parent: this.userListAside });
    searchInput.addEventListener('input', () => this.controller.handleSearchInput(searchInput.value));
    this.userListAside.append(this.userList);
    return this.userListAside;
  }
}
