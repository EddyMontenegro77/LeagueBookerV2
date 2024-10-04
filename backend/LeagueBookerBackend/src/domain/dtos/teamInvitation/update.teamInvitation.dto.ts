export class UpdateInvitationStatusDTO {
    private constructor(
        public readonly id: number,        // ID de la invitación
        public readonly status: 'pending' | 'accepted' | 'rejected'  // Nuevo estado de la invitación
    ) {}

    static create(object: { [key: string]: any }): [string?, UpdateInvitationStatusDTO?] {
        const { id, status } = object;

        //if (typeof id !== 'number' || id <= 0) return ['Invalid invitation id'];
        if (!['pending', 'accepted', 'rejected'].includes(status)) return ['Invalid status'];

        return [undefined, new UpdateInvitationStatusDTO(id, status)];
    }
}
