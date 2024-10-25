export class InvitationRequestDTO {
    status: 'accepted' | 'rejected';

    constructor(status:'accepted' | 'rejected')
    {
    this.status= status
    }
  }
  