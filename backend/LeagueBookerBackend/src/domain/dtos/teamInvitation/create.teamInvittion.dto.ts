export class TeamInvitationDTO {
    private constructor(
        public readonly teamId: number,    // ID del equipo que envía la invitación
        public readonly playerId: number   // ID del jugador invitado
    ) {}

    static create(object: { [key: string]: any }): [string?, TeamInvitationDTO?] {
        const { teamId, playerId } = object;

        if (typeof teamId !== 'number' || teamId <= 0) return ['Invalid teamId'];
        if (typeof playerId !== 'number' || playerId <= 0) return ['Invalid playerId'];

        return [undefined, new TeamInvitationDTO(teamId, playerId)];
    }
}