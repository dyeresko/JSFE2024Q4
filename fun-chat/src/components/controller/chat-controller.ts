import { IUserStatus, User } from '../models/user';
import { Router } from '../router/router';
import { isUserType } from '../utils/utilities';
import { ChatView } from '../view/chat/chat-view';
import { WebsocketController } from './websocket-controller';
import { Request } from '../models/request';

export class ChatController {
  public view: ChatView;
  public user: User | undefined = undefined;
  public currentChatMate: string = '';
  public currentChatMateStatus: string = '';
  public message: string = '';
  private onlineUsers: IUserStatus[] = [];
  private offlineUsers: IUserStatus[] = [];
  private websocketController: WebsocketController;
  private router: Router;
  private editMode: boolean = false;
  private messageIdToEdit = '';
  private messageElementToEdit: HTMLElement = document.createElement('span');

  constructor(websocketController: WebsocketController, router: Router) {
    this.router = router;
    this.websocketController = websocketController;
    websocketController.addHandler((data) => this.handleMessage(data));
    this.view = new ChatView(this, this.router);
    this.getUsers();
  }

  public handleLogOutClick(): void {
    if (this.user) {
      this.websocketController.logoutAccounts.push(this.user);
    }
    this.user?.logOut();
    sessionStorage.removeItem('user');
    globalThis.location.hash = '/';
  }

  public handleChatSubmitClick(): void {
    if (this.editMode) {
      this.handleCancelClick();
      if (this.messageElementToEdit.textContent !== this.message) {
        this.messageElementToEdit.textContent = this.message;
        const editedLabel = this.messageElementToEdit.parentElement?.querySelector('.edited-label');
        if (editedLabel) {
          editedLabel.textContent = 'edited';
        }
        this.user?.updateMessage(this.messageIdToEdit, this.message);
      }
      this.view.updateSubmitButton(true);
    } else {
      this.user?.sendMessage(this.currentChatMate, this.message);
      this.view.updateChatInput('');
      this.message = '';
      this.view.updateSubmitButton(true);
    }
  }

  public handleSearchInput(value: string): void {
    const users = [...this.onlineUsers, ...this.offlineUsers];
    this.view.userList.remove();
    this.view.userList = document.createElement('ul');
    this.view.renderUsers(users.filter((user) => user.login.toLowerCase().includes(value.toLocaleLowerCase())));
  }

  public handleListItemClick(listItem: HTMLElement): void {
    this.currentChatMate = listItem.textContent ?? '';
    this.currentChatMateStatus = listItem.classList.contains('online-list-item') ? 'online' : 'offline';
    this.view.updateChatMate();
    this.user?.getMessagesFromUser(this.currentChatMate);
    this.view.enableFormInput();
  }

  public handleChatInput(chatInput: HTMLTextAreaElement): void {
    this.message = chatInput.value;
    if (chatInput.value.length === 0) {
      this.view.updateSubmitButton(true);
    } else {
      this.view.updateSubmitButton(false);
    }
  }

  public handleCancelClick(): void {
    this.editMode = false;
    this.view.removeCancelButton();
    this.view.updateChatInput('');
  }

  public handleEditClick(messageElement: HTMLElement, messageID: string): void {
    this.editMode = true;
    if (messageElement.textContent) {
      this.view.updateChatInput(messageElement.textContent);
      this.message = messageElement.textContent;
    }
    this.messageIdToEdit = messageID;
    this.messageElementToEdit = messageElement;
    this.view.updateSubmitButton(false);
    this.view.drawCancelButton();
  }
  public handleDeleteClick(messageElement: HTMLElement, messageID: string): void {
    this.messageIdToEdit = messageID;
    this.messageElementToEdit = messageElement;
    messageElement.remove();
    this.user?.deleteMessage(messageID);
  }
  private addUser(user: IUserStatus): void {
    if (user.isLogined) {
      this.onlineUsers.push(user);
      this.offlineUsers = this.offlineUsers.filter((offlineUser) => offlineUser.login !== user.login);
    } else {
      this.offlineUsers.push(user);
      this.onlineUsers = this.onlineUsers.filter((onlineUser) => onlineUser.login !== user.login);
    }
    this.view.userList.remove();
    this.view.userList = document.createElement('ul');
    this.view.renderUsers(this.onlineUsers);
    this.view.renderUsers(this.offlineUsers);
  }

  private getUsers(): void {
    if (this.websocketController.socket.readyState === WebSocket.OPEN) {
      const userJson = sessionStorage.getItem('user');
      if (userJson !== 'undefined' && userJson) {
        const userData = JSON.parse(userJson);
        if (userData && isUserType(userData)) {
          this.user = new User(userData.name, userData.password, this.websocketController);
          this.user.getActiveUsers();
          this.user.getInactiveUsers();
          this.view.updateUserHeaderText();
        }
      }
    } else {
      setTimeout(() => this.getUsers(), 1000);
    }
  }

  private handleExternalLoginMessage(data: Request): void {
    if (
      data.type === 'USER_EXTERNAL_LOGIN' &&
      !this.onlineUsers.some((user) => user.login === data.payload.user.login)
    ) {
      this.addUser(data.payload.user);
      if (data.payload.user.login === this.currentChatMate) {
        this.currentChatMateStatus = 'online';
      }
      this.view.updateChatMate();
    }
  }
  private handleExternalLogoutMessage(data: Request): void {
    if (data.type === 'USER_EXTERNAL_LOGOUT') {
      this.addUser(data.payload.user);
      if (data.payload.user.login === this.currentChatMate) {
        this.currentChatMateStatus = 'offline';
      }
      this.view.updateChatMate();
    }
  }

  private handleDeleteMessage(data: Request): void {
    if (data.type === 'MSG_DELETE' && !data.id) {
      const message = document.querySelector(`[data-message-id="${data.payload.message.id}"]`);
      if (message) {
        message.remove();
      }
    }
  }

  private handleUserActiveMessage(data: Request): void {
    if (data.type === 'USER_ACTIVE') {
      if (data.payload?.users) {
        this.onlineUsers = data.payload?.users.filter((onlineUser) => {
          if (this.user?.name) {
            return onlineUser.login !== this.user.name;
          }
        });
      }
      this.view.userList.remove();
      this.view.userList = document.createElement('ul');
      this.view.renderUsers(this.onlineUsers);
      this.view.renderUsers(this.offlineUsers);
    }
  }

  private handleUserInactiveMessage(data: Request): void {
    if (data.type === 'USER_INACTIVE') {
      if (data.payload?.users) {
        this.offlineUsers = data.payload?.users.filter((offlineUser) => {
          if (this.user?.name) {
            return offlineUser.login !== this.user.name;
          }
        });
      }
      this.view.userList.remove();
      this.view.userList = document.createElement('ul');
      this.view.renderUsers(this.onlineUsers);
      this.view.renderUsers(this.offlineUsers);
    }
  }

  private handleMessageSendMessage(data: Request): void {
    if (data.type === 'MSG_SEND') {
      this.view.removeMessagesHistoryWindowText();
      if (data.id) {
        this.view.drawMessage(data.payload.message, 'to');
      } else {
        if (data.payload.message.from === this.currentChatMate) {
          this.view.drawMessage(data.payload.message, 'from');
        }
      }
      this.scrollToBottom();
    }
  }

  private handleMessagesFromUserMessage(data: Request): void {
    if (data.type === 'MSG_FROM_USER') {
      if (data.payload.messages.length === 0) {
        this.view.updateMessagesHistoryWindowText('Send your first message...');
      } else {
        this.view.cleanMessagesHistoryWindow();
        for (const message of data.payload.messages) {
          if (message.from === this.user?.name) {
            this.view.drawMessage(message, 'to');
          } else if (message.from === this.currentChatMate) {
            this.view.drawMessage(message, 'from');
          }
        }
      }
    }
  }

  private handleEditMessage(data: Request): void {
    if (data.type === 'MSG_EDIT' && !data.id) {
      const message = document.querySelector(`[data-message-id="${data.payload.message.id}"]`);
      if (message !== null) {
        const editedLabel = message.querySelector('.edited-label');
        console.log(editedLabel);
        if (editedLabel) {
          editedLabel.textContent = 'edited';
        }
        const messageToShow = message.querySelector('.message-to-show');
        if (messageToShow) {
          messageToShow.textContent = data.payload.message.text;
        }
      }
    }
  }

  private scrollToBottom(): void {
    this.view.messagesHistoryWindow.scrollTop = this.view.messagesHistoryWindow.scrollHeight;
  }

  private handleMessage(data: Request): void {
    this.handleExternalLoginMessage(data);
    this.handleExternalLogoutMessage(data);
    this.handleUserActiveMessage(data);
    this.handleUserInactiveMessage(data);
    this.handleMessageSendMessage(data);
    this.handleMessagesFromUserMessage(data);
    this.handleDeleteMessage(data);
    this.handleEditMessage(data);
  }
}
