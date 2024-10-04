export class TournamentInvitationDTO {
    private constructor(
        public readonly teamId: number,    // ID del equipo que envía la invitación
        public readonly tournamentId: number   // ID del jugador invitado
    ) {}

    static create(object: { [key: string]: any }): [string?, TournamentInvitationDTO?] {
        const { teamId, tournamentId } = object;

        if (typeof teamId !== 'number' || teamId <= 0) return ['Invalid teamId'];
        if (typeof tournamentId !== 'number' || tournamentId <= 0) return ['Invalid tournamentId'];

        return [undefined, new TournamentInvitationDTO(teamId, tournamentId)];
    }
}