import { ChatController } from '../../controller/chat-controller';
import { Router } from '../../router/router';
import { createButton, createElement, createInput, drawButton } from '../../utils/utilities';
import rsLogoPath from '../../assets/logo-rs.svg';
import gitHubLogoPath from '../../assets/github-logo.svg';
import './chat.css';
import { IUserStatus } from '../../models/user';
import { IMessage } from '../../models/request';

export class ChatView {
  public main: HTMLElement;
  public router: Router;
  public userList: HTMLUListElement;
  public userListAside: HTMLElement;
  public messagesHistoryWindow: HTMLElement;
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
  private submitButton: HTMLButtonElement;
  private chatInput: HTMLTextAreaElement;
  private form: HTMLElement;
  private cancelButton: HTMLButtonElement;

  constructor(controller: ChatController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
    this.userList = document.createElement('ul');
    this.userHeader = createElement({
      element: 'h4',
      classes: ['user-header'],
      text: `Welcome ${this.controller.user?.name}!`,
    });
    this.chatHeader = createElement({ element: 'header', classes: ['chat-header'] });
    this.chatMateName = createElement({ element: 'span', classes: ['chat-mate-name'] });
    this.chatMateStatus = createElement({ element: 'span', classes: ['chat-mate-status'] });
    this.userListAside = createElement({ element: 'aside', classes: ['user-list-aside'] });
    this.chatWindow = createElement({ element: 'section', classes: ['chat-window'] });
    this.form = createElement({ element: 'form', classes: ['chat-form'] });
    this.cancelButton = createButton({ classes: ['cancel-button'], text: 'x' });
    this.submitButton = createButton({
      type: 'submit',
      classes: ['button', 'send-button'],
      text: 'Send',
    });
    this.submitButton.disabled = true;
    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.controller.handleChatSubmitClick();
    });
    this.chatInput = document.createElement('textarea');
    this.chatInput.disabled = true;
    this.chatInput.placeholder = 'Your message...';
    this.chatInput.classList.add('chat-input');
    this.chatInput.addEventListener('input', () => this.controller.handleChatInput(this.chatInput));
    this.chatInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        if (this.controller.message.length > 0) {
          this.controller.handleChatSubmitClick();
        }
      }
    });
    this.messagesHistoryWindow = createElement({
      element: 'section',
      classes: ['messages-history-window', 'center'],
      text: 'Choose user you want to chat',
    });
    this.generateMessageForm();
  }
  public draw(): void {
    document.body.append(this.main);
    this.main.classList.add('chat-main');
    this.main.classList.remove('login-main');
    this.drawHeader();
    this.drawMainContent();
    this.drawFooter();
  }

  public renderUsers(users: IUserStatus[]): void {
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

  public updateUserHeaderText(): void {
    this.userHeader.textContent = `Welcome ${this.controller.user?.name}!`;
  }

  public updateChatInput(value: string): void {
    this.chatInput.value = value;
  }

  public updateSubmitButton(disabled: boolean): void {
    this.submitButton.disabled = disabled;
  }

  public drawHeader(): void {
    const headerSection = createElement({ element: 'section', classes: ['header'] });
    this.main.append(headerSection);
    const appName = createElement({
      element: 'h4',
      classes: ['chat-name'],
      text: 'Fun Chat',
    });

    headerSection.append(this.userHeader);
    headerSection.append(appName);
    drawButton(createButton({ classes: ['log-out-button'], parent: headerSection, text: 'Log out' }), () =>
      this.controller.handleLogOutClick()
    );
    const infoButton = this.generateInfoButton(headerSection);
    infoButton.addEventListener('click', () => (globalThis.location.hash = '/info'));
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
      element: 'h4',
      classes: ['rs-school-header'],
      text: this.schoolName,
      parent: logoContainer,
    });
    const authorName = createElement({
      element: 'h4',
      classes: ['author-name'],
      text: this.authorName,
    });
    const githubProfile = document.createElement('a');
    githubProfile.append(githubLogo);
    githubProfile.href = this.gitHubLink;
    const yearOfCreation = createElement({
      element: 'h4',
      classes: ['year-of-creation'],
      text: this.creationYear,
    });
    footerSection.append(logoContainer);
    footerSection.append(authorName);
    footerSection.append(githubProfile);
    footerSection.append(yearOfCreation);
  }

  private drawMainContent(): void {
    const mainContainer = createElement({ element: 'section', classes: ['main-section'] });
    const userListAside = this.generateUserListAside();
    mainContainer.append(userListAside);
    this.generateChatWindow();
    mainContainer.append(this.chatWindow);
    this.main.append(mainContainer);
  }

  public drawMessage(message: IMessage, messageStatus: 'to' | 'from'): void {
    const messageSpace = createElement({ element: 'div', classes: ['message-space'] });
    messageSpace.dataset.messageId = message.id;
    const messageContainer = createElement({ element: 'div', classes: ['message-container'], parent: messageSpace });
    const messageInfo = createElement({ element: 'div', classes: ['message-info'], parent: messageContainer });
    const senderName = createElement({ element: 'span', classes: ['message-sender-name'], parent: messageInfo });
    const time = new Date(message.datetime);
    const changeMessageContainer = createElement({
      element: 'div',
      classes: ['change-message-container'],
    });
    const editedLabel = createElement({ element: 'label', classes: ['edited-label'], parent: changeMessageContainer });
    if (message.status.isEdited) {
      editedLabel.textContent = 'edited';
    }
    createElement({
      element: 'span',
      classes: ['message-send-date'],
      parent: messageInfo,
      text: `${time.toLocaleDateString()}, ${time.toLocaleTimeString()}`,
    });
    senderName.textContent = message.from;
    const messageToShow = createElement({
      element: 'div',
      classes: ['message-to-show'],
      text: message.text,
      parent: messageContainer,
    });
    if (messageStatus === 'to') {
      messageSpace.classList.add('sender');
      const changeMessageButtons = createElement({
        element: 'div',
        classes: ['change-message-buttons'],
        parent: changeMessageContainer,
      });
      const editButton = createButton({ classes: ['edit-button'], text: 'Edit', parent: changeMessageButtons });
      editButton.addEventListener('click', () => this.controller.handleEditClick(messageToShow, message.id));
      const deleteButton = createButton({ classes: ['delete-button'], text: 'Delete', parent: changeMessageButtons });
      deleteButton.addEventListener('click', () => this.controller.handleDeleteClick(messageSpace, message.id));
    } else {
      messageSpace.classList.add('receiver');
    }
    messageContainer.append(changeMessageContainer);
    this.messagesHistoryWindow.prepend(messageSpace);
  }

  public updateChatMate(): void {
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

  public drawCancelButton(): void {
    this.cancelButton.addEventListener('click', () => this.controller.handleCancelClick());
    this.form.insertBefore(this.cancelButton, this.form.children[1]);
  }

  public removeCancelButton(): void {
    this.cancelButton.remove();
  }

  public enableFormInput(): void {
    this.chatInput.disabled = false;
  }

  public cleanMessagesHistoryWindow(): void {
    while (this.messagesHistoryWindow.firstChild) {
      this.messagesHistoryWindow.firstChild.remove();
    }
    this.messagesHistoryWindow.classList.remove('center');
  }

  public updateMessagesHistoryWindowText(text: string): void {
    this.messagesHistoryWindow.classList.add('center');
    this.messagesHistoryWindow.textContent = text;
  }

  public removeMessagesHistoryWindowText(): void {
    if (this.messagesHistoryWindow.firstElementChild?.classList.contains('message-space')) return;
    this.messagesHistoryWindow.textContent = '';
    this.messagesHistoryWindow.classList.remove('center');
  }

  private generateChatWindow(): HTMLElement {
    this.chatWindow.append(this.chatHeader);
    this.chatHeader.append(this.chatMateName);
    this.chatHeader.append(this.chatMateStatus);
    this.chatWindow.append(this.messagesHistoryWindow);
    this.chatWindow.append(this.form);
    return this.chatWindow;
  }

  private generateMessageForm(): void {
    this.form.append(this.chatInput);
    this.form.append(this.submitButton);
  }

  private generateUserListAside(): HTMLElement {
    this.userListAside = createElement({ element: 'aside', classes: ['user-list-aside'] });
    const searchInput = createInput({ type: 'text', classes: ['search-input'], parent: this.userListAside });
    searchInput.addEventListener('input', () => this.controller.handleSearchInput(searchInput.value));
    this.userListAside.append(this.userList);
    return this.userListAside;
  }
  private generateInfoButton(parent: HTMLElement): HTMLButtonElement {
    const submitButton = createButton({ type: 'button', classes: ['button', 'info-button'], parent: parent });
    submitButton.textContent = 'Info';
    return submitButton;
  }
}
