var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __require = /* @__PURE__ */ ((x2) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x2, {
  get: (a3, b2) => (typeof require !== "undefined" ? require : a3)[b2]
}) : x2)(function(x2) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x2 + '" is not supported');
});
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e3) {
    throw err = [e3], e3;
  }
};
var __commonJS = (cb, mod2) => function __require2() {
  try {
    return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
  } catch (e3) {
    throw mod2 = 0, e3;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
  mod2
));

// node_modules/discord-api-types/gateway/v10.js
var require_v10 = __commonJS({
  "node_modules/discord-api-types/gateway/v10.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GatewayRequestChannelInfoField = exports.VoiceChannelEffectSendAnimationType = exports.GatewayDispatchEvents = exports.GatewayCapabilityBits = exports.GatewayIntentBits = exports.GatewayCloseCodes = exports.GatewayOpcodes = exports.GatewayVersion = void 0;
    exports.GatewayVersion = "10";
    var GatewayOpcodes2;
    (function(GatewayOpcodes3) {
      GatewayOpcodes3[GatewayOpcodes3["Dispatch"] = 0] = "Dispatch";
      GatewayOpcodes3[GatewayOpcodes3["Heartbeat"] = 1] = "Heartbeat";
      GatewayOpcodes3[GatewayOpcodes3["Identify"] = 2] = "Identify";
      GatewayOpcodes3[GatewayOpcodes3["PresenceUpdate"] = 3] = "PresenceUpdate";
      GatewayOpcodes3[GatewayOpcodes3["VoiceStateUpdate"] = 4] = "VoiceStateUpdate";
      GatewayOpcodes3[GatewayOpcodes3["Resume"] = 6] = "Resume";
      GatewayOpcodes3[GatewayOpcodes3["Reconnect"] = 7] = "Reconnect";
      GatewayOpcodes3[GatewayOpcodes3["RequestGuildMembers"] = 8] = "RequestGuildMembers";
      GatewayOpcodes3[GatewayOpcodes3["InvalidSession"] = 9] = "InvalidSession";
      GatewayOpcodes3[GatewayOpcodes3["Hello"] = 10] = "Hello";
      GatewayOpcodes3[GatewayOpcodes3["HeartbeatAck"] = 11] = "HeartbeatAck";
      GatewayOpcodes3[GatewayOpcodes3["RequestSoundboardSounds"] = 31] = "RequestSoundboardSounds";
      GatewayOpcodes3[GatewayOpcodes3["RequestChannelInfo"] = 43] = "RequestChannelInfo";
    })(GatewayOpcodes2 || (exports.GatewayOpcodes = GatewayOpcodes2 = {}));
    var GatewayCloseCodes2;
    (function(GatewayCloseCodes3) {
      GatewayCloseCodes3[GatewayCloseCodes3["UnknownError"] = 4e3] = "UnknownError";
      GatewayCloseCodes3[GatewayCloseCodes3["UnknownOpcode"] = 4001] = "UnknownOpcode";
      GatewayCloseCodes3[GatewayCloseCodes3["DecodeError"] = 4002] = "DecodeError";
      GatewayCloseCodes3[GatewayCloseCodes3["NotAuthenticated"] = 4003] = "NotAuthenticated";
      GatewayCloseCodes3[GatewayCloseCodes3["AuthenticationFailed"] = 4004] = "AuthenticationFailed";
      GatewayCloseCodes3[GatewayCloseCodes3["AlreadyAuthenticated"] = 4005] = "AlreadyAuthenticated";
      GatewayCloseCodes3[GatewayCloseCodes3["InvalidSeq"] = 4007] = "InvalidSeq";
      GatewayCloseCodes3[GatewayCloseCodes3["RateLimited"] = 4008] = "RateLimited";
      GatewayCloseCodes3[GatewayCloseCodes3["SessionTimedOut"] = 4009] = "SessionTimedOut";
      GatewayCloseCodes3[GatewayCloseCodes3["InvalidShard"] = 4010] = "InvalidShard";
      GatewayCloseCodes3[GatewayCloseCodes3["ShardingRequired"] = 4011] = "ShardingRequired";
      GatewayCloseCodes3[GatewayCloseCodes3["InvalidAPIVersion"] = 4012] = "InvalidAPIVersion";
      GatewayCloseCodes3[GatewayCloseCodes3["InvalidIntents"] = 4013] = "InvalidIntents";
      GatewayCloseCodes3[GatewayCloseCodes3["DisallowedIntents"] = 4014] = "DisallowedIntents";
    })(GatewayCloseCodes2 || (exports.GatewayCloseCodes = GatewayCloseCodes2 = {}));
    var GatewayIntentBits2;
    (function(GatewayIntentBits3) {
      GatewayIntentBits3[GatewayIntentBits3["None"] = 0] = "None";
      GatewayIntentBits3[GatewayIntentBits3["Guilds"] = 1] = "Guilds";
      GatewayIntentBits3[GatewayIntentBits3["GuildMembers"] = 2] = "GuildMembers";
      GatewayIntentBits3[GatewayIntentBits3["GuildModeration"] = 4] = "GuildModeration";
      GatewayIntentBits3[GatewayIntentBits3["GuildBans"] = 4] = "GuildBans";
      GatewayIntentBits3[GatewayIntentBits3["GuildExpressions"] = 8] = "GuildExpressions";
      GatewayIntentBits3[GatewayIntentBits3["GuildEmojisAndStickers"] = 8] = "GuildEmojisAndStickers";
      GatewayIntentBits3[GatewayIntentBits3["GuildIntegrations"] = 16] = "GuildIntegrations";
      GatewayIntentBits3[GatewayIntentBits3["GuildWebhooks"] = 32] = "GuildWebhooks";
      GatewayIntentBits3[GatewayIntentBits3["GuildInvites"] = 64] = "GuildInvites";
      GatewayIntentBits3[GatewayIntentBits3["GuildVoiceStates"] = 128] = "GuildVoiceStates";
      GatewayIntentBits3[GatewayIntentBits3["GuildPresences"] = 256] = "GuildPresences";
      GatewayIntentBits3[GatewayIntentBits3["GuildMessages"] = 512] = "GuildMessages";
      GatewayIntentBits3[GatewayIntentBits3["GuildMessageReactions"] = 1024] = "GuildMessageReactions";
      GatewayIntentBits3[GatewayIntentBits3["GuildMessageTyping"] = 2048] = "GuildMessageTyping";
      GatewayIntentBits3[GatewayIntentBits3["DirectMessages"] = 4096] = "DirectMessages";
      GatewayIntentBits3[GatewayIntentBits3["DirectMessageReactions"] = 8192] = "DirectMessageReactions";
      GatewayIntentBits3[GatewayIntentBits3["DirectMessageTyping"] = 16384] = "DirectMessageTyping";
      GatewayIntentBits3[GatewayIntentBits3["MessageContent"] = 32768] = "MessageContent";
      GatewayIntentBits3[GatewayIntentBits3["GuildScheduledEvents"] = 65536] = "GuildScheduledEvents";
      GatewayIntentBits3[GatewayIntentBits3["AutoModerationConfiguration"] = 1048576] = "AutoModerationConfiguration";
      GatewayIntentBits3[GatewayIntentBits3["AutoModerationExecution"] = 2097152] = "AutoModerationExecution";
      GatewayIntentBits3[GatewayIntentBits3["GuildMessagePolls"] = 16777216] = "GuildMessagePolls";
      GatewayIntentBits3[GatewayIntentBits3["DirectMessagePolls"] = 33554432] = "DirectMessagePolls";
    })(GatewayIntentBits2 || (exports.GatewayIntentBits = GatewayIntentBits2 = {}));
    var GatewayCapabilityBits2;
    (function(GatewayCapabilityBits3) {
      GatewayCapabilityBits3[GatewayCapabilityBits3["None"] = 0] = "None";
      GatewayCapabilityBits3[GatewayCapabilityBits3["ChannelObfuscation"] = 32768] = "ChannelObfuscation";
    })(GatewayCapabilityBits2 || (exports.GatewayCapabilityBits = GatewayCapabilityBits2 = {}));
    var GatewayDispatchEvents2;
    (function(GatewayDispatchEvents3) {
      GatewayDispatchEvents3["ApplicationCommandPermissionsUpdate"] = "APPLICATION_COMMAND_PERMISSIONS_UPDATE";
      GatewayDispatchEvents3["AutoModerationActionExecution"] = "AUTO_MODERATION_ACTION_EXECUTION";
      GatewayDispatchEvents3["AutoModerationRuleCreate"] = "AUTO_MODERATION_RULE_CREATE";
      GatewayDispatchEvents3["AutoModerationRuleDelete"] = "AUTO_MODERATION_RULE_DELETE";
      GatewayDispatchEvents3["AutoModerationRuleUpdate"] = "AUTO_MODERATION_RULE_UPDATE";
      GatewayDispatchEvents3["ChannelCreate"] = "CHANNEL_CREATE";
      GatewayDispatchEvents3["ChannelDelete"] = "CHANNEL_DELETE";
      GatewayDispatchEvents3["ChannelInfo"] = "CHANNEL_INFO";
      GatewayDispatchEvents3["ChannelPinsUpdate"] = "CHANNEL_PINS_UPDATE";
      GatewayDispatchEvents3["ChannelUpdate"] = "CHANNEL_UPDATE";
      GatewayDispatchEvents3["EntitlementCreate"] = "ENTITLEMENT_CREATE";
      GatewayDispatchEvents3["EntitlementDelete"] = "ENTITLEMENT_DELETE";
      GatewayDispatchEvents3["EntitlementUpdate"] = "ENTITLEMENT_UPDATE";
      GatewayDispatchEvents3["GuildAuditLogEntryCreate"] = "GUILD_AUDIT_LOG_ENTRY_CREATE";
      GatewayDispatchEvents3["GuildBanAdd"] = "GUILD_BAN_ADD";
      GatewayDispatchEvents3["GuildBanRemove"] = "GUILD_BAN_REMOVE";
      GatewayDispatchEvents3["GuildCreate"] = "GUILD_CREATE";
      GatewayDispatchEvents3["GuildDelete"] = "GUILD_DELETE";
      GatewayDispatchEvents3["GuildEmojisUpdate"] = "GUILD_EMOJIS_UPDATE";
      GatewayDispatchEvents3["GuildIntegrationsUpdate"] = "GUILD_INTEGRATIONS_UPDATE";
      GatewayDispatchEvents3["GuildMemberAdd"] = "GUILD_MEMBER_ADD";
      GatewayDispatchEvents3["GuildMemberRemove"] = "GUILD_MEMBER_REMOVE";
      GatewayDispatchEvents3["GuildMembersChunk"] = "GUILD_MEMBERS_CHUNK";
      GatewayDispatchEvents3["GuildMemberUpdate"] = "GUILD_MEMBER_UPDATE";
      GatewayDispatchEvents3["GuildRoleCreate"] = "GUILD_ROLE_CREATE";
      GatewayDispatchEvents3["GuildRoleDelete"] = "GUILD_ROLE_DELETE";
      GatewayDispatchEvents3["GuildRoleUpdate"] = "GUILD_ROLE_UPDATE";
      GatewayDispatchEvents3["GuildScheduledEventCreate"] = "GUILD_SCHEDULED_EVENT_CREATE";
      GatewayDispatchEvents3["GuildScheduledEventDelete"] = "GUILD_SCHEDULED_EVENT_DELETE";
      GatewayDispatchEvents3["GuildScheduledEventUpdate"] = "GUILD_SCHEDULED_EVENT_UPDATE";
      GatewayDispatchEvents3["GuildScheduledEventUserAdd"] = "GUILD_SCHEDULED_EVENT_USER_ADD";
      GatewayDispatchEvents3["GuildScheduledEventUserRemove"] = "GUILD_SCHEDULED_EVENT_USER_REMOVE";
      GatewayDispatchEvents3["GuildSoundboardSoundCreate"] = "GUILD_SOUNDBOARD_SOUND_CREATE";
      GatewayDispatchEvents3["GuildSoundboardSoundDelete"] = "GUILD_SOUNDBOARD_SOUND_DELETE";
      GatewayDispatchEvents3["GuildSoundboardSoundsUpdate"] = "GUILD_SOUNDBOARD_SOUNDS_UPDATE";
      GatewayDispatchEvents3["GuildSoundboardSoundUpdate"] = "GUILD_SOUNDBOARD_SOUND_UPDATE";
      GatewayDispatchEvents3["SoundboardSounds"] = "SOUNDBOARD_SOUNDS";
      GatewayDispatchEvents3["GuildStickersUpdate"] = "GUILD_STICKERS_UPDATE";
      GatewayDispatchEvents3["GuildUpdate"] = "GUILD_UPDATE";
      GatewayDispatchEvents3["IntegrationCreate"] = "INTEGRATION_CREATE";
      GatewayDispatchEvents3["IntegrationDelete"] = "INTEGRATION_DELETE";
      GatewayDispatchEvents3["IntegrationUpdate"] = "INTEGRATION_UPDATE";
      GatewayDispatchEvents3["InteractionCreate"] = "INTERACTION_CREATE";
      GatewayDispatchEvents3["InviteCreate"] = "INVITE_CREATE";
      GatewayDispatchEvents3["InviteDelete"] = "INVITE_DELETE";
      GatewayDispatchEvents3["MessageCreate"] = "MESSAGE_CREATE";
      GatewayDispatchEvents3["MessageDelete"] = "MESSAGE_DELETE";
      GatewayDispatchEvents3["MessageDeleteBulk"] = "MESSAGE_DELETE_BULK";
      GatewayDispatchEvents3["MessagePollVoteAdd"] = "MESSAGE_POLL_VOTE_ADD";
      GatewayDispatchEvents3["MessagePollVoteRemove"] = "MESSAGE_POLL_VOTE_REMOVE";
      GatewayDispatchEvents3["MessageReactionAdd"] = "MESSAGE_REACTION_ADD";
      GatewayDispatchEvents3["MessageReactionRemove"] = "MESSAGE_REACTION_REMOVE";
      GatewayDispatchEvents3["MessageReactionRemoveAll"] = "MESSAGE_REACTION_REMOVE_ALL";
      GatewayDispatchEvents3["MessageReactionRemoveEmoji"] = "MESSAGE_REACTION_REMOVE_EMOJI";
      GatewayDispatchEvents3["MessageUpdate"] = "MESSAGE_UPDATE";
      GatewayDispatchEvents3["PresenceUpdate"] = "PRESENCE_UPDATE";
      GatewayDispatchEvents3["RateLimited"] = "RATE_LIMITED";
      GatewayDispatchEvents3["Ready"] = "READY";
      GatewayDispatchEvents3["Resumed"] = "RESUMED";
      GatewayDispatchEvents3["StageInstanceCreate"] = "STAGE_INSTANCE_CREATE";
      GatewayDispatchEvents3["StageInstanceDelete"] = "STAGE_INSTANCE_DELETE";
      GatewayDispatchEvents3["StageInstanceUpdate"] = "STAGE_INSTANCE_UPDATE";
      GatewayDispatchEvents3["SubscriptionCreate"] = "SUBSCRIPTION_CREATE";
      GatewayDispatchEvents3["SubscriptionDelete"] = "SUBSCRIPTION_DELETE";
      GatewayDispatchEvents3["SubscriptionUpdate"] = "SUBSCRIPTION_UPDATE";
      GatewayDispatchEvents3["ThreadCreate"] = "THREAD_CREATE";
      GatewayDispatchEvents3["ThreadDelete"] = "THREAD_DELETE";
      GatewayDispatchEvents3["ThreadListSync"] = "THREAD_LIST_SYNC";
      GatewayDispatchEvents3["ThreadMembersUpdate"] = "THREAD_MEMBERS_UPDATE";
      GatewayDispatchEvents3["ThreadMemberUpdate"] = "THREAD_MEMBER_UPDATE";
      GatewayDispatchEvents3["ThreadUpdate"] = "THREAD_UPDATE";
      GatewayDispatchEvents3["TypingStart"] = "TYPING_START";
      GatewayDispatchEvents3["UserUpdate"] = "USER_UPDATE";
      GatewayDispatchEvents3["VoiceChannelEffectSend"] = "VOICE_CHANNEL_EFFECT_SEND";
      GatewayDispatchEvents3["VoiceChannelStartTimeUpdate"] = "VOICE_CHANNEL_START_TIME_UPDATE";
      GatewayDispatchEvents3["VoiceChannelStatusUpdate"] = "VOICE_CHANNEL_STATUS_UPDATE";
      GatewayDispatchEvents3["VoiceServerUpdate"] = "VOICE_SERVER_UPDATE";
      GatewayDispatchEvents3["VoiceStateUpdate"] = "VOICE_STATE_UPDATE";
      GatewayDispatchEvents3["WebhooksUpdate"] = "WEBHOOKS_UPDATE";
    })(GatewayDispatchEvents2 || (exports.GatewayDispatchEvents = GatewayDispatchEvents2 = {}));
    var VoiceChannelEffectSendAnimationType2;
    (function(VoiceChannelEffectSendAnimationType3) {
      VoiceChannelEffectSendAnimationType3[VoiceChannelEffectSendAnimationType3["Premium"] = 0] = "Premium";
      VoiceChannelEffectSendAnimationType3[VoiceChannelEffectSendAnimationType3["Basic"] = 1] = "Basic";
    })(VoiceChannelEffectSendAnimationType2 || (exports.VoiceChannelEffectSendAnimationType = VoiceChannelEffectSendAnimationType2 = {}));
    var GatewayRequestChannelInfoField2;
    (function(GatewayRequestChannelInfoField3) {
      GatewayRequestChannelInfoField3["Status"] = "status";
      GatewayRequestChannelInfoField3["VoiceStartTime"] = "voice_start_time";
    })(GatewayRequestChannelInfoField2 || (exports.GatewayRequestChannelInfoField = GatewayRequestChannelInfoField2 = {}));
  }
});

// node_modules/discord-api-types/globals.js
var require_globals = __commonJS({
  "node_modules/discord-api-types/globals.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FormattingPatterns = void 0;
    var timestampStyles = "DFRSTdfst";
    var timestampLength = 13;
    exports.FormattingPatterns = {
      /**
       * Regular expression for matching a user mention, strictly without a nickname
       *
       * The `id` group property is present on the `exec` result of this expression
       */
      User: /<@(?<id>\d{17,20})>/,
      /**
       * Regular expression for matching a user mention, strictly with a nickname
       *
       * The `id` group property is present on the `exec` result of this expression
       *
       * @deprecated Passing `!` in user mentions is no longer necessary / supported, and future message contents won't have it
       */
      UserWithNickname: /<@!(?<id>\d{17,20})>/,
      /**
       * Regular expression for matching a user mention, with or without a nickname
       *
       * The `id` group property is present on the `exec` result of this expression
       *
       * @deprecated Passing `!` in user mentions is no longer necessary / supported, and future message contents won't have it
       */
      UserWithOptionalNickname: /<@!?(?<id>\d{17,20})>/,
      /**
       * Regular expression for matching a channel mention
       *
       * The `id` group property is present on the `exec` result of this expression
       */
      Channel: /<#(?<id>\d{17,20})>/,
      /**
       * Regular expression for matching a role mention
       *
       * The `id` group property is present on the `exec` result of this expression
       */
      Role: /<@&(?<id>\d{17,20})>/,
      /**
       * Regular expression for matching a game profile mention
       *
       * The `id` group property is present on the `exec` result of this expression
       */
      GameProfile: /<@\$(?<id>\d{17,20})>/,
      /**
       * Regular expression for matching a application command mention
       *
       * The `fullName` (possibly including `name`, `subcommandOrGroup` and `subcommand`) and `id` group properties are present on the `exec` result of this expression
       */
      SlashCommand: /<\/(?<fullName>(?<name>[-_\p{Letter}\p{Number}\p{sc=Deva}\p{sc=Thai}]{1,32})(?: (?<subcommandOrGroup>[-_\p{Letter}\p{Number}\p{sc=Deva}\p{sc=Thai}]{1,32}))?(?: (?<subcommand>[-_\p{Letter}\p{Number}\p{sc=Deva}\p{sc=Thai}]{1,32}))?):(?<id>\d{17,20})>/u,
      /**
       * Regular expression for matching a custom emoji, either static or animated
       *
       * The `animated`, `name` and `id` group properties are present on the `exec` result of this expression
       */
      Emoji: /<(?<animated>a)?:(?<name>\w{2,32}):(?<id>\d{17,20})>/,
      /**
       * Regular expression for matching strictly an animated custom emoji
       *
       * The `animated`, `name` and `id` group properties are present on the `exec` result of this expression
       */
      AnimatedEmoji: /<(?<animated>a):(?<name>\w{2,32}):(?<id>\d{17,20})>/,
      /**
       * Regular expression for matching strictly a static custom emoji
       *
       * The `name` and `id` group properties are present on the `exec` result of this expression
       */
      StaticEmoji: /<:(?<name>\w{2,32}):(?<id>\d{17,20})>/,
      /**
       * Regular expression for matching a timestamp, either default or custom styled
       *
       * The `timestamp` and `style` group properties are present on the `exec` result of this expression
       */
      Timestamp: new RegExp(`<t:(?<timestamp>-?\\d{1,${timestampLength}})(:(?<style>[${timestampStyles}]))?>`),
      /**
       * Regular expression for matching strictly default styled timestamps
       *
       * The `timestamp` group property is present on the `exec` result of this expression
       */
      DefaultStyledTimestamp: new RegExp(`<t:(?<timestamp>-?\\d{1,${timestampLength}})>`),
      /**
       * Regular expression for matching strictly custom styled timestamps
       *
       * The `timestamp` and `style` group properties are present on the `exec` result of this expression
       */
      StyledTimestamp: new RegExp(`<t:(?<timestamp>-?\\d{1,${timestampLength}}):(?<style>[${timestampStyles}])>`),
      /**
       * Regular expression for matching a guild navigation mention
       *
       * The `type` group property is present on the `exec` result of this expression
       */
      GuildNavigation: /<id:(?<type>customize|browse|guide|linked-roles)>/,
      /**
       * Regular expression for matching a linked role mention
       *
       * The `id` group property is present on the `exec` result of this expression
       */
      LinkedRole: /<id:linked-roles:(?<id>\d{17,20})>/
    };
    Object.freeze(exports.FormattingPatterns);
  }
});

// node_modules/discord-api-types/payloads/common.js
var require_common = __commonJS({
  "node_modules/discord-api-types/payloads/common.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PermissionFlagsBits = void 0;
    exports.PermissionFlagsBits = {
      /**
       * Allows creation of instant invites
       *
       * Applies to channel types: Text, Voice, Stage
       */
      CreateInstantInvite: 1n << 0n,
      /**
       * Allows kicking members
       */
      KickMembers: 1n << 1n,
      /**
       * Allows banning members
       */
      BanMembers: 1n << 2n,
      /**
       * Allows all permissions and bypasses channel permission overwrites
       */
      Administrator: 1n << 3n,
      /**
       * Allows management and editing of channels
       *
       * Applies to channel types: Text, Voice, Stage
       */
      ManageChannels: 1n << 4n,
      /**
       * Allows management and editing of the guild
       */
      ManageGuild: 1n << 5n,
      /**
       * Allows for the addition of reactions to messages. This permission does not apply to reacting with an existing reaction on a message
       *
       * Applies to channel types: Text, Voice, Stage
       */
      AddReactions: 1n << 6n,
      /**
       * Allows for viewing of audit logs
       */
      ViewAuditLog: 1n << 7n,
      /**
       * Allows for using priority speaker in a voice channel
       *
       * Applies to channel types: Voice
       */
      PrioritySpeaker: 1n << 8n,
      /**
       * Allows the user to go live
       *
       * Applies to channel types: Voice, Stage
       */
      Stream: 1n << 9n,
      /**
       * Allows guild members to view a channel, which includes reading messages in text channels and joining voice channels
       *
       * Applies to channel types: Text, Voice, Stage
       */
      ViewChannel: 1n << 10n,
      /**
       * Allows for sending messages in a channel and creating threads in a forum
       * (does not allow sending messages in threads)
       *
       * Applies to channel types: Text, Voice, Stage
       */
      SendMessages: 1n << 11n,
      /**
       * Allows for sending of `/tts` messages
       *
       * Applies to channel types: Text, Voice, Stage
       */
      SendTTSMessages: 1n << 12n,
      /**
       * Allows for deletion of other users messages
       *
       * Applies to channel types: Text, Voice, Stage
       */
      ManageMessages: 1n << 13n,
      /**
       * Links sent by users with this permission will be auto-embedded
       *
       * Applies to channel types: Text, Voice, Stage
       */
      EmbedLinks: 1n << 14n,
      /**
       * Allows for uploading images and files
       *
       * Applies to channel types: Text, Voice, Stage
       */
      AttachFiles: 1n << 15n,
      /**
       * Allows for reading of message history
       *
       * Applies to channel types: Text, Voice, Stage
       */
      ReadMessageHistory: 1n << 16n,
      /**
       * Allows for using the `@everyone` tag to notify all users in a channel,
       * and the `@here` tag to notify all online users in a channel
       *
       * Applies to channel types: Text, Voice, Stage
       */
      MentionEveryone: 1n << 17n,
      /**
       * Allows the usage of custom emojis from other servers
       *
       * Applies to channel types: Text, Voice, Stage
       */
      UseExternalEmojis: 1n << 18n,
      /**
       * Allows for viewing guild insights
       */
      ViewGuildInsights: 1n << 19n,
      /**
       * Allows for joining of a voice channel
       *
       * Applies to channel types: Voice, Stage
       */
      Connect: 1n << 20n,
      /**
       * Allows for speaking in a voice channel
       *
       * Applies to channel types: Voice
       */
      Speak: 1n << 21n,
      /**
       * Allows for muting members in a voice channel
       *
       * Applies to channel types: Voice, Stage
       */
      MuteMembers: 1n << 22n,
      /**
       * Allows for deafening of members in a voice channel
       *
       * Applies to channel types: Voice
       */
      DeafenMembers: 1n << 23n,
      /**
       * Allows for moving of members between voice channels
       *
       * Applies to channel types: Voice, Stage
       */
      MoveMembers: 1n << 24n,
      /**
       * Allows for using voice-activity-detection in a voice channel
       *
       * Applies to channel types: Voice
       */
      UseVAD: 1n << 25n,
      /**
       * Allows for modification of own nickname
       */
      ChangeNickname: 1n << 26n,
      /**
       * Allows for modification of other users nicknames
       */
      ManageNicknames: 1n << 27n,
      /**
       * Allows management and editing of roles
       *
       * Applies to channel types: Text, Voice, Stage
       */
      ManageRoles: 1n << 28n,
      /**
       * Allows management and editing of webhooks
       *
       * Applies to channel types: Text, Voice, Stage
       */
      ManageWebhooks: 1n << 29n,
      /**
       * Allows management and editing of emojis, stickers, and soundboard sounds
       *
       * @deprecated This is the old name for {@link PermissionFlagsBits.ManageGuildExpressions}
       */
      ManageEmojisAndStickers: 1n << 30n,
      /**
       * Allows for editing and deleting emojis, stickers, and soundboard sounds created by all users
       */
      ManageGuildExpressions: 1n << 30n,
      /**
       * Allows members to use application commands, including slash commands and context menu commands
       *
       * Applies to channel types: Text, Voice, Stage
       */
      UseApplicationCommands: 1n << 31n,
      /**
       * Allows for requesting to speak in stage channels
       *
       * Applies to channel types: Stage
       */
      RequestToSpeak: 1n << 32n,
      /**
       * Allows for editing and deleting scheduled events created by all users
       *
       * Applies to channel types: Voice, Stage
       */
      ManageEvents: 1n << 33n,
      /**
       * Allows for deleting and archiving threads, and viewing all private threads
       *
       * Applies to channel types: Text
       */
      ManageThreads: 1n << 34n,
      /**
       * Allows for creating public and announcement threads
       *
       * Applies to channel types: Text
       */
      CreatePublicThreads: 1n << 35n,
      /**
       * Allows for creating private threads
       *
       * Applies to channel types: Text
       */
      CreatePrivateThreads: 1n << 36n,
      /**
       * Allows the usage of custom stickers from other servers
       *
       * Applies to channel types: Text, Voice, Stage
       */
      UseExternalStickers: 1n << 37n,
      /**
       * Allows for sending messages in threads
       *
       * Applies to channel types: Text
       */
      SendMessagesInThreads: 1n << 38n,
      /**
       * Allows for using Activities (applications with the {@link ApplicationFlags.Embedded} flag)
       *
       * Applies to channel types: Text, Voice
       */
      UseEmbeddedActivities: 1n << 39n,
      /**
       * Allows for timing out users to prevent them from sending or reacting to messages in chat and threads,
       * and from speaking in voice and stage channels
       */
      ModerateMembers: 1n << 40n,
      /**
       * Allows for viewing role subscription insights
       */
      ViewCreatorMonetizationAnalytics: 1n << 41n,
      /**
       * Allows for using soundboard in a voice channel
       *
       * Applies to channel types: Voice
       */
      UseSoundboard: 1n << 42n,
      /**
       * Allows for creating emojis, stickers, and soundboard sounds, and editing and deleting those created by the current user
       */
      CreateGuildExpressions: 1n << 43n,
      /**
       * Allows for creating scheduled events, and editing and deleting those created by the current user
       *
       * Applies to channel types: Voice, Stage
       */
      CreateEvents: 1n << 44n,
      /**
       * Allows the usage of custom soundboard sounds from other servers
       *
       * Applies to channel types: Voice
       */
      UseExternalSounds: 1n << 45n,
      /**
       * Allows sending voice messages
       *
       * Applies to channel types: Text, Voice, Stage
       */
      SendVoiceMessages: 1n << 46n,
      /**
       * Allows setting voice channel status
       *
       * Applies to channel types: Voice
       */
      SetVoiceChannelStatus: 1n << 48n,
      /**
       * Allows sending polls
       *
       * Applies to channel types: Text, Voice, Stage
       */
      SendPolls: 1n << 49n,
      /**
       * Allows user-installed apps to send public responses. When disabled, users will still be allowed to use their apps but the responses will be ephemeral. This only applies to apps not also installed to the server
       *
       * Applies to channel types: Text, Voice, Stage
       */
      UseExternalApps: 1n << 50n,
      /**
       * Allows pinning and unpinning messages
       *
       * Applies to channel types: Text
       */
      PinMessages: 1n << 51n,
      /**
       * Allows bypassing slowmode restrictions
       *
       * Applies to channel types: Text, Voice, Stage
       */
      BypassSlowmode: 1n << 52n
    };
    Object.freeze(exports.PermissionFlagsBits);
  }
});

// node_modules/discord-api-types/payloads/v10/application.js
var require_application = __commonJS({
  "node_modules/discord-api-types/payloads/v10/application.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ApplicationWebhookEventStatus = exports.ActivityLocationKind = exports.ApplicationRoleConnectionMetadataType = exports.ApplicationFlags = void 0;
    var ApplicationFlags2;
    (function(ApplicationFlags3) {
      ApplicationFlags3[ApplicationFlags3["None"] = 0] = "None";
      ApplicationFlags3[ApplicationFlags3["EmbeddedReleased"] = 2] = "EmbeddedReleased";
      ApplicationFlags3[ApplicationFlags3["ManagedEmoji"] = 4] = "ManagedEmoji";
      ApplicationFlags3[ApplicationFlags3["EmbeddedIAP"] = 8] = "EmbeddedIAP";
      ApplicationFlags3[ApplicationFlags3["GroupDMCreate"] = 16] = "GroupDMCreate";
      ApplicationFlags3[ApplicationFlags3["ApplicationAutoModerationRuleCreateBadge"] = 64] = "ApplicationAutoModerationRuleCreateBadge";
      ApplicationFlags3[ApplicationFlags3["RPCHasConnected"] = 2048] = "RPCHasConnected";
      ApplicationFlags3[ApplicationFlags3["GatewayPresence"] = 4096] = "GatewayPresence";
      ApplicationFlags3[ApplicationFlags3["GatewayPresenceLimited"] = 8192] = "GatewayPresenceLimited";
      ApplicationFlags3[ApplicationFlags3["GatewayGuildMembers"] = 16384] = "GatewayGuildMembers";
      ApplicationFlags3[ApplicationFlags3["GatewayGuildMembersLimited"] = 32768] = "GatewayGuildMembersLimited";
      ApplicationFlags3[ApplicationFlags3["VerificationPendingGuildLimit"] = 65536] = "VerificationPendingGuildLimit";
      ApplicationFlags3[ApplicationFlags3["Embedded"] = 131072] = "Embedded";
      ApplicationFlags3[ApplicationFlags3["GatewayMessageContent"] = 262144] = "GatewayMessageContent";
      ApplicationFlags3[ApplicationFlags3["GatewayMessageContentLimited"] = 524288] = "GatewayMessageContentLimited";
      ApplicationFlags3[ApplicationFlags3["EmbeddedFirstParty"] = 1048576] = "EmbeddedFirstParty";
      ApplicationFlags3[ApplicationFlags3["ApplicationCommandBadge"] = 8388608] = "ApplicationCommandBadge";
    })(ApplicationFlags2 || (exports.ApplicationFlags = ApplicationFlags2 = {}));
    var ApplicationRoleConnectionMetadataType2;
    (function(ApplicationRoleConnectionMetadataType3) {
      ApplicationRoleConnectionMetadataType3[ApplicationRoleConnectionMetadataType3["IntegerLessThanOrEqual"] = 1] = "IntegerLessThanOrEqual";
      ApplicationRoleConnectionMetadataType3[ApplicationRoleConnectionMetadataType3["IntegerGreaterThanOrEqual"] = 2] = "IntegerGreaterThanOrEqual";
      ApplicationRoleConnectionMetadataType3[ApplicationRoleConnectionMetadataType3["IntegerEqual"] = 3] = "IntegerEqual";
      ApplicationRoleConnectionMetadataType3[ApplicationRoleConnectionMetadataType3["IntegerNotEqual"] = 4] = "IntegerNotEqual";
      ApplicationRoleConnectionMetadataType3[ApplicationRoleConnectionMetadataType3["DatetimeLessThanOrEqual"] = 5] = "DatetimeLessThanOrEqual";
      ApplicationRoleConnectionMetadataType3[ApplicationRoleConnectionMetadataType3["DatetimeGreaterThanOrEqual"] = 6] = "DatetimeGreaterThanOrEqual";
      ApplicationRoleConnectionMetadataType3[ApplicationRoleConnectionMetadataType3["BooleanEqual"] = 7] = "BooleanEqual";
      ApplicationRoleConnectionMetadataType3[ApplicationRoleConnectionMetadataType3["BooleanNotEqual"] = 8] = "BooleanNotEqual";
    })(ApplicationRoleConnectionMetadataType2 || (exports.ApplicationRoleConnectionMetadataType = ApplicationRoleConnectionMetadataType2 = {}));
    var ActivityLocationKind2;
    (function(ActivityLocationKind3) {
      ActivityLocationKind3["GuildChannel"] = "gc";
      ActivityLocationKind3["PrivateChannel"] = "pc";
    })(ActivityLocationKind2 || (exports.ActivityLocationKind = ActivityLocationKind2 = {}));
    var ApplicationWebhookEventStatus2;
    (function(ApplicationWebhookEventStatus3) {
      ApplicationWebhookEventStatus3[ApplicationWebhookEventStatus3["Disabled"] = 1] = "Disabled";
      ApplicationWebhookEventStatus3[ApplicationWebhookEventStatus3["Enabled"] = 2] = "Enabled";
      ApplicationWebhookEventStatus3[ApplicationWebhookEventStatus3["DisabledByDiscord"] = 3] = "DisabledByDiscord";
    })(ApplicationWebhookEventStatus2 || (exports.ApplicationWebhookEventStatus = ApplicationWebhookEventStatus2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/applicationIdentityProfile.js
var require_applicationIdentityProfile = __commonJS({
  "node_modules/discord-api-types/payloads/v10/applicationIdentityProfile.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ApplicationIdentityProfileDynamicFieldType = void 0;
    var ApplicationIdentityProfileDynamicFieldType2;
    (function(ApplicationIdentityProfileDynamicFieldType3) {
      ApplicationIdentityProfileDynamicFieldType3[ApplicationIdentityProfileDynamicFieldType3["String"] = 1] = "String";
      ApplicationIdentityProfileDynamicFieldType3[ApplicationIdentityProfileDynamicFieldType3["Number"] = 2] = "Number";
      ApplicationIdentityProfileDynamicFieldType3[ApplicationIdentityProfileDynamicFieldType3["Media"] = 3] = "Media";
    })(ApplicationIdentityProfileDynamicFieldType2 || (exports.ApplicationIdentityProfileDynamicFieldType = ApplicationIdentityProfileDynamicFieldType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/auditLog.js
var require_auditLog = __commonJS({
  "node_modules/discord-api-types/payloads/v10/auditLog.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AuditLogOptionsType = exports.AuditLogEvent = void 0;
    var AuditLogEvent2;
    (function(AuditLogEvent3) {
      AuditLogEvent3[AuditLogEvent3["GuildUpdate"] = 1] = "GuildUpdate";
      AuditLogEvent3[AuditLogEvent3["ChannelCreate"] = 10] = "ChannelCreate";
      AuditLogEvent3[AuditLogEvent3["ChannelUpdate"] = 11] = "ChannelUpdate";
      AuditLogEvent3[AuditLogEvent3["ChannelDelete"] = 12] = "ChannelDelete";
      AuditLogEvent3[AuditLogEvent3["ChannelOverwriteCreate"] = 13] = "ChannelOverwriteCreate";
      AuditLogEvent3[AuditLogEvent3["ChannelOverwriteUpdate"] = 14] = "ChannelOverwriteUpdate";
      AuditLogEvent3[AuditLogEvent3["ChannelOverwriteDelete"] = 15] = "ChannelOverwriteDelete";
      AuditLogEvent3[AuditLogEvent3["ChannelPositionUpdate"] = 16] = "ChannelPositionUpdate";
      AuditLogEvent3[AuditLogEvent3["MemberKick"] = 20] = "MemberKick";
      AuditLogEvent3[AuditLogEvent3["MemberPrune"] = 21] = "MemberPrune";
      AuditLogEvent3[AuditLogEvent3["MemberBanAdd"] = 22] = "MemberBanAdd";
      AuditLogEvent3[AuditLogEvent3["MemberBanRemove"] = 23] = "MemberBanRemove";
      AuditLogEvent3[AuditLogEvent3["MemberUpdate"] = 24] = "MemberUpdate";
      AuditLogEvent3[AuditLogEvent3["MemberRoleUpdate"] = 25] = "MemberRoleUpdate";
      AuditLogEvent3[AuditLogEvent3["MemberMove"] = 26] = "MemberMove";
      AuditLogEvent3[AuditLogEvent3["MemberDisconnect"] = 27] = "MemberDisconnect";
      AuditLogEvent3[AuditLogEvent3["BotAdd"] = 28] = "BotAdd";
      AuditLogEvent3[AuditLogEvent3["RoleCreate"] = 30] = "RoleCreate";
      AuditLogEvent3[AuditLogEvent3["RoleUpdate"] = 31] = "RoleUpdate";
      AuditLogEvent3[AuditLogEvent3["RoleDelete"] = 32] = "RoleDelete";
      AuditLogEvent3[AuditLogEvent3["RolePositionUpdate"] = 33] = "RolePositionUpdate";
      AuditLogEvent3[AuditLogEvent3["InviteCreate"] = 40] = "InviteCreate";
      AuditLogEvent3[AuditLogEvent3["InviteUpdate"] = 41] = "InviteUpdate";
      AuditLogEvent3[AuditLogEvent3["InviteDelete"] = 42] = "InviteDelete";
      AuditLogEvent3[AuditLogEvent3["WebhookCreate"] = 50] = "WebhookCreate";
      AuditLogEvent3[AuditLogEvent3["WebhookUpdate"] = 51] = "WebhookUpdate";
      AuditLogEvent3[AuditLogEvent3["WebhookDelete"] = 52] = "WebhookDelete";
      AuditLogEvent3[AuditLogEvent3["EmojiCreate"] = 60] = "EmojiCreate";
      AuditLogEvent3[AuditLogEvent3["EmojiUpdate"] = 61] = "EmojiUpdate";
      AuditLogEvent3[AuditLogEvent3["EmojiDelete"] = 62] = "EmojiDelete";
      AuditLogEvent3[AuditLogEvent3["MessageDelete"] = 72] = "MessageDelete";
      AuditLogEvent3[AuditLogEvent3["MessageBulkDelete"] = 73] = "MessageBulkDelete";
      AuditLogEvent3[AuditLogEvent3["MessagePin"] = 74] = "MessagePin";
      AuditLogEvent3[AuditLogEvent3["MessageUnpin"] = 75] = "MessageUnpin";
      AuditLogEvent3[AuditLogEvent3["IntegrationCreate"] = 80] = "IntegrationCreate";
      AuditLogEvent3[AuditLogEvent3["IntegrationUpdate"] = 81] = "IntegrationUpdate";
      AuditLogEvent3[AuditLogEvent3["IntegrationDelete"] = 82] = "IntegrationDelete";
      AuditLogEvent3[AuditLogEvent3["StageInstanceCreate"] = 83] = "StageInstanceCreate";
      AuditLogEvent3[AuditLogEvent3["StageInstanceUpdate"] = 84] = "StageInstanceUpdate";
      AuditLogEvent3[AuditLogEvent3["StageInstanceDelete"] = 85] = "StageInstanceDelete";
      AuditLogEvent3[AuditLogEvent3["StickerCreate"] = 90] = "StickerCreate";
      AuditLogEvent3[AuditLogEvent3["StickerUpdate"] = 91] = "StickerUpdate";
      AuditLogEvent3[AuditLogEvent3["StickerDelete"] = 92] = "StickerDelete";
      AuditLogEvent3[AuditLogEvent3["GuildScheduledEventCreate"] = 100] = "GuildScheduledEventCreate";
      AuditLogEvent3[AuditLogEvent3["GuildScheduledEventUpdate"] = 101] = "GuildScheduledEventUpdate";
      AuditLogEvent3[AuditLogEvent3["GuildScheduledEventDelete"] = 102] = "GuildScheduledEventDelete";
      AuditLogEvent3[AuditLogEvent3["ThreadCreate"] = 110] = "ThreadCreate";
      AuditLogEvent3[AuditLogEvent3["ThreadUpdate"] = 111] = "ThreadUpdate";
      AuditLogEvent3[AuditLogEvent3["ThreadDelete"] = 112] = "ThreadDelete";
      AuditLogEvent3[AuditLogEvent3["ApplicationCommandPermissionUpdate"] = 121] = "ApplicationCommandPermissionUpdate";
      AuditLogEvent3[AuditLogEvent3["SoundboardSoundCreate"] = 130] = "SoundboardSoundCreate";
      AuditLogEvent3[AuditLogEvent3["SoundboardSoundUpdate"] = 131] = "SoundboardSoundUpdate";
      AuditLogEvent3[AuditLogEvent3["SoundboardSoundDelete"] = 132] = "SoundboardSoundDelete";
      AuditLogEvent3[AuditLogEvent3["AutoModerationRuleCreate"] = 140] = "AutoModerationRuleCreate";
      AuditLogEvent3[AuditLogEvent3["AutoModerationRuleUpdate"] = 141] = "AutoModerationRuleUpdate";
      AuditLogEvent3[AuditLogEvent3["AutoModerationRuleDelete"] = 142] = "AutoModerationRuleDelete";
      AuditLogEvent3[AuditLogEvent3["AutoModerationBlockMessage"] = 143] = "AutoModerationBlockMessage";
      AuditLogEvent3[AuditLogEvent3["AutoModerationFlagToChannel"] = 144] = "AutoModerationFlagToChannel";
      AuditLogEvent3[AuditLogEvent3["AutoModerationUserCommunicationDisabled"] = 145] = "AutoModerationUserCommunicationDisabled";
      AuditLogEvent3[AuditLogEvent3["AutoModerationQuarantineUser"] = 146] = "AutoModerationQuarantineUser";
      AuditLogEvent3[AuditLogEvent3["CreatorMonetizationRequestCreated"] = 150] = "CreatorMonetizationRequestCreated";
      AuditLogEvent3[AuditLogEvent3["CreatorMonetizationTermsAccepted"] = 151] = "CreatorMonetizationTermsAccepted";
      AuditLogEvent3[AuditLogEvent3["OnboardingPromptCreate"] = 163] = "OnboardingPromptCreate";
      AuditLogEvent3[AuditLogEvent3["OnboardingPromptUpdate"] = 164] = "OnboardingPromptUpdate";
      AuditLogEvent3[AuditLogEvent3["OnboardingPromptDelete"] = 165] = "OnboardingPromptDelete";
      AuditLogEvent3[AuditLogEvent3["OnboardingCreate"] = 166] = "OnboardingCreate";
      AuditLogEvent3[AuditLogEvent3["OnboardingUpdate"] = 167] = "OnboardingUpdate";
      AuditLogEvent3[AuditLogEvent3["HomeSettingsCreate"] = 190] = "HomeSettingsCreate";
      AuditLogEvent3[AuditLogEvent3["HomeSettingsUpdate"] = 191] = "HomeSettingsUpdate";
      AuditLogEvent3[AuditLogEvent3["VoiceChannelStatusCreate"] = 192] = "VoiceChannelStatusCreate";
      AuditLogEvent3[AuditLogEvent3["VoiceChannelStatusDelete"] = 193] = "VoiceChannelStatusDelete";
    })(AuditLogEvent2 || (exports.AuditLogEvent = AuditLogEvent2 = {}));
    var AuditLogOptionsType2;
    (function(AuditLogOptionsType3) {
      AuditLogOptionsType3["Role"] = "0";
      AuditLogOptionsType3["Member"] = "1";
    })(AuditLogOptionsType2 || (exports.AuditLogOptionsType = AuditLogOptionsType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/autoModeration.js
var require_autoModeration = __commonJS({
  "node_modules/discord-api-types/payloads/v10/autoModeration.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AutoModerationActionType = exports.AutoModerationRuleEventType = exports.AutoModerationRuleKeywordPresetType = exports.AutoModerationRuleTriggerType = void 0;
    var AutoModerationRuleTriggerType2;
    (function(AutoModerationRuleTriggerType3) {
      AutoModerationRuleTriggerType3[AutoModerationRuleTriggerType3["Keyword"] = 1] = "Keyword";
      AutoModerationRuleTriggerType3[AutoModerationRuleTriggerType3["Spam"] = 3] = "Spam";
      AutoModerationRuleTriggerType3[AutoModerationRuleTriggerType3["KeywordPreset"] = 4] = "KeywordPreset";
      AutoModerationRuleTriggerType3[AutoModerationRuleTriggerType3["MentionSpam"] = 5] = "MentionSpam";
      AutoModerationRuleTriggerType3[AutoModerationRuleTriggerType3["MemberProfile"] = 6] = "MemberProfile";
    })(AutoModerationRuleTriggerType2 || (exports.AutoModerationRuleTriggerType = AutoModerationRuleTriggerType2 = {}));
    var AutoModerationRuleKeywordPresetType2;
    (function(AutoModerationRuleKeywordPresetType3) {
      AutoModerationRuleKeywordPresetType3[AutoModerationRuleKeywordPresetType3["Profanity"] = 1] = "Profanity";
      AutoModerationRuleKeywordPresetType3[AutoModerationRuleKeywordPresetType3["SexualContent"] = 2] = "SexualContent";
      AutoModerationRuleKeywordPresetType3[AutoModerationRuleKeywordPresetType3["Slurs"] = 3] = "Slurs";
    })(AutoModerationRuleKeywordPresetType2 || (exports.AutoModerationRuleKeywordPresetType = AutoModerationRuleKeywordPresetType2 = {}));
    var AutoModerationRuleEventType2;
    (function(AutoModerationRuleEventType3) {
      AutoModerationRuleEventType3[AutoModerationRuleEventType3["MessageSend"] = 1] = "MessageSend";
      AutoModerationRuleEventType3[AutoModerationRuleEventType3["MemberUpdate"] = 2] = "MemberUpdate";
    })(AutoModerationRuleEventType2 || (exports.AutoModerationRuleEventType = AutoModerationRuleEventType2 = {}));
    var AutoModerationActionType2;
    (function(AutoModerationActionType3) {
      AutoModerationActionType3[AutoModerationActionType3["BlockMessage"] = 1] = "BlockMessage";
      AutoModerationActionType3[AutoModerationActionType3["SendAlertMessage"] = 2] = "SendAlertMessage";
      AutoModerationActionType3[AutoModerationActionType3["Timeout"] = 3] = "Timeout";
      AutoModerationActionType3[AutoModerationActionType3["BlockMemberInteraction"] = 4] = "BlockMemberInteraction";
    })(AutoModerationActionType2 || (exports.AutoModerationActionType = AutoModerationActionType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/channel.js
var require_channel = __commonJS({
  "node_modules/discord-api-types/payloads/v10/channel.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ChannelFlags = exports.ThreadMemberFlags = exports.ThreadAutoArchiveDuration = exports.OverwriteType = exports.VideoQualityMode = exports.ChannelType = exports.ForumLayoutType = exports.SortOrderType = void 0;
    var SortOrderType2;
    (function(SortOrderType3) {
      SortOrderType3[SortOrderType3["LatestActivity"] = 0] = "LatestActivity";
      SortOrderType3[SortOrderType3["CreationDate"] = 1] = "CreationDate";
    })(SortOrderType2 || (exports.SortOrderType = SortOrderType2 = {}));
    var ForumLayoutType2;
    (function(ForumLayoutType3) {
      ForumLayoutType3[ForumLayoutType3["NotSet"] = 0] = "NotSet";
      ForumLayoutType3[ForumLayoutType3["ListView"] = 1] = "ListView";
      ForumLayoutType3[ForumLayoutType3["GalleryView"] = 2] = "GalleryView";
    })(ForumLayoutType2 || (exports.ForumLayoutType = ForumLayoutType2 = {}));
    var ChannelType2;
    (function(ChannelType3) {
      ChannelType3[ChannelType3["GuildText"] = 0] = "GuildText";
      ChannelType3[ChannelType3["DM"] = 1] = "DM";
      ChannelType3[ChannelType3["GuildVoice"] = 2] = "GuildVoice";
      ChannelType3[ChannelType3["GroupDM"] = 3] = "GroupDM";
      ChannelType3[ChannelType3["GuildCategory"] = 4] = "GuildCategory";
      ChannelType3[ChannelType3["GuildAnnouncement"] = 5] = "GuildAnnouncement";
      ChannelType3[ChannelType3["AnnouncementThread"] = 10] = "AnnouncementThread";
      ChannelType3[ChannelType3["PublicThread"] = 11] = "PublicThread";
      ChannelType3[ChannelType3["PrivateThread"] = 12] = "PrivateThread";
      ChannelType3[ChannelType3["GuildStageVoice"] = 13] = "GuildStageVoice";
      ChannelType3[ChannelType3["GuildDirectory"] = 14] = "GuildDirectory";
      ChannelType3[ChannelType3["GuildForum"] = 15] = "GuildForum";
      ChannelType3[ChannelType3["GuildMedia"] = 16] = "GuildMedia";
      ChannelType3[ChannelType3["GuildNews"] = 5] = "GuildNews";
      ChannelType3[ChannelType3["GuildNewsThread"] = 10] = "GuildNewsThread";
      ChannelType3[ChannelType3["GuildPublicThread"] = 11] = "GuildPublicThread";
      ChannelType3[ChannelType3["GuildPrivateThread"] = 12] = "GuildPrivateThread";
    })(ChannelType2 || (exports.ChannelType = ChannelType2 = {}));
    var VideoQualityMode2;
    (function(VideoQualityMode3) {
      VideoQualityMode3[VideoQualityMode3["Auto"] = 1] = "Auto";
      VideoQualityMode3[VideoQualityMode3["Full"] = 2] = "Full";
    })(VideoQualityMode2 || (exports.VideoQualityMode = VideoQualityMode2 = {}));
    var OverwriteType2;
    (function(OverwriteType3) {
      OverwriteType3[OverwriteType3["Role"] = 0] = "Role";
      OverwriteType3[OverwriteType3["Member"] = 1] = "Member";
    })(OverwriteType2 || (exports.OverwriteType = OverwriteType2 = {}));
    var ThreadAutoArchiveDuration2;
    (function(ThreadAutoArchiveDuration3) {
      ThreadAutoArchiveDuration3[ThreadAutoArchiveDuration3["OneHour"] = 60] = "OneHour";
      ThreadAutoArchiveDuration3[ThreadAutoArchiveDuration3["OneDay"] = 1440] = "OneDay";
      ThreadAutoArchiveDuration3[ThreadAutoArchiveDuration3["ThreeDays"] = 4320] = "ThreeDays";
      ThreadAutoArchiveDuration3[ThreadAutoArchiveDuration3["OneWeek"] = 10080] = "OneWeek";
    })(ThreadAutoArchiveDuration2 || (exports.ThreadAutoArchiveDuration = ThreadAutoArchiveDuration2 = {}));
    var ThreadMemberFlags2;
    (function(ThreadMemberFlags3) {
      ThreadMemberFlags3[ThreadMemberFlags3["None"] = 0] = "None";
      ThreadMemberFlags3[ThreadMemberFlags3["HasInteracted"] = 1] = "HasInteracted";
      ThreadMemberFlags3[ThreadMemberFlags3["AllMessages"] = 2] = "AllMessages";
      ThreadMemberFlags3[ThreadMemberFlags3["OnlyMentions"] = 4] = "OnlyMentions";
      ThreadMemberFlags3[ThreadMemberFlags3["NoMessages"] = 8] = "NoMessages";
    })(ThreadMemberFlags2 || (exports.ThreadMemberFlags = ThreadMemberFlags2 = {}));
    var ChannelFlags2;
    (function(ChannelFlags3) {
      ChannelFlags3[ChannelFlags3["None"] = 0] = "None";
      ChannelFlags3[ChannelFlags3["GuildFeedRemoved"] = 1] = "GuildFeedRemoved";
      ChannelFlags3[ChannelFlags3["Pinned"] = 2] = "Pinned";
      ChannelFlags3[ChannelFlags3["ActiveChannelsRemoved"] = 4] = "ActiveChannelsRemoved";
      ChannelFlags3[ChannelFlags3["RequireTag"] = 16] = "RequireTag";
      ChannelFlags3[ChannelFlags3["IsSpam"] = 32] = "IsSpam";
      ChannelFlags3[ChannelFlags3["IsGuildResourceChannel"] = 128] = "IsGuildResourceChannel";
      ChannelFlags3[ChannelFlags3["ClydeAI"] = 256] = "ClydeAI";
      ChannelFlags3[ChannelFlags3["IsScheduledForDeletion"] = 512] = "IsScheduledForDeletion";
      ChannelFlags3[ChannelFlags3["HideMediaDownloadOptions"] = 32768] = "HideMediaDownloadOptions";
      ChannelFlags3[ChannelFlags3["ChannelObfuscated"] = 131072] = "ChannelObfuscated";
      ChannelFlags3[ChannelFlags3["IsSpoilerChannel"] = 2097152] = "IsSpoilerChannel";
    })(ChannelFlags2 || (exports.ChannelFlags = ChannelFlags2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/gateway.js
var require_gateway = __commonJS({
  "node_modules/discord-api-types/payloads/v10/gateway.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ActivityFlags = exports.StatusDisplayType = exports.ActivityType = exports.ActivityPlatform = exports.PresenceUpdateStatus = void 0;
    var PresenceUpdateStatus2;
    (function(PresenceUpdateStatus3) {
      PresenceUpdateStatus3["Online"] = "online";
      PresenceUpdateStatus3["DoNotDisturb"] = "dnd";
      PresenceUpdateStatus3["Idle"] = "idle";
      PresenceUpdateStatus3["Invisible"] = "invisible";
      PresenceUpdateStatus3["Offline"] = "offline";
    })(PresenceUpdateStatus2 || (exports.PresenceUpdateStatus = PresenceUpdateStatus2 = {}));
    var ActivityPlatform2;
    (function(ActivityPlatform3) {
      ActivityPlatform3["Desktop"] = "desktop";
      ActivityPlatform3["Xbox"] = "xbox";
      ActivityPlatform3["Samsung"] = "samsung";
      ActivityPlatform3["IOS"] = "ios";
      ActivityPlatform3["Android"] = "android";
      ActivityPlatform3["Embedded"] = "embedded";
      ActivityPlatform3["PS4"] = "ps4";
      ActivityPlatform3["PS5"] = "ps5";
    })(ActivityPlatform2 || (exports.ActivityPlatform = ActivityPlatform2 = {}));
    var ActivityType2;
    (function(ActivityType3) {
      ActivityType3[ActivityType3["Playing"] = 0] = "Playing";
      ActivityType3[ActivityType3["Streaming"] = 1] = "Streaming";
      ActivityType3[ActivityType3["Listening"] = 2] = "Listening";
      ActivityType3[ActivityType3["Watching"] = 3] = "Watching";
      ActivityType3[ActivityType3["Custom"] = 4] = "Custom";
      ActivityType3[ActivityType3["Competing"] = 5] = "Competing";
    })(ActivityType2 || (exports.ActivityType = ActivityType2 = {}));
    var StatusDisplayType2;
    (function(StatusDisplayType3) {
      StatusDisplayType3[StatusDisplayType3["Name"] = 0] = "Name";
      StatusDisplayType3[StatusDisplayType3["State"] = 1] = "State";
      StatusDisplayType3[StatusDisplayType3["Details"] = 2] = "Details";
    })(StatusDisplayType2 || (exports.StatusDisplayType = StatusDisplayType2 = {}));
    var ActivityFlags2;
    (function(ActivityFlags3) {
      ActivityFlags3[ActivityFlags3["None"] = 0] = "None";
      ActivityFlags3[ActivityFlags3["Instance"] = 1] = "Instance";
      ActivityFlags3[ActivityFlags3["Join"] = 2] = "Join";
      ActivityFlags3[ActivityFlags3["Spectate"] = 4] = "Spectate";
      ActivityFlags3[ActivityFlags3["JoinRequest"] = 8] = "JoinRequest";
      ActivityFlags3[ActivityFlags3["Sync"] = 16] = "Sync";
      ActivityFlags3[ActivityFlags3["Play"] = 32] = "Play";
      ActivityFlags3[ActivityFlags3["PartyPrivacyFriends"] = 64] = "PartyPrivacyFriends";
      ActivityFlags3[ActivityFlags3["PartyPrivacyVoiceChannel"] = 128] = "PartyPrivacyVoiceChannel";
      ActivityFlags3[ActivityFlags3["Embedded"] = 256] = "Embedded";
    })(ActivityFlags2 || (exports.ActivityFlags = ActivityFlags2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/guild.js
var require_guild = __commonJS({
  "node_modules/discord-api-types/payloads/v10/guild.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GuildOnboardingPromptType = exports.GuildOnboardingMode = exports.MembershipScreeningFieldType = exports.GuildWidgetStyle = exports.IntegrationExpireBehavior = exports.GuildMemberFlags = exports.GuildFeature = exports.GuildSystemChannelFlags = exports.GuildHubType = exports.GuildPremiumTier = exports.GuildVerificationLevel = exports.GuildNSFWLevel = exports.GuildMFALevel = exports.GuildExplicitContentFilter = exports.GuildDefaultMessageNotifications = void 0;
    var GuildDefaultMessageNotifications2;
    (function(GuildDefaultMessageNotifications3) {
      GuildDefaultMessageNotifications3[GuildDefaultMessageNotifications3["AllMessages"] = 0] = "AllMessages";
      GuildDefaultMessageNotifications3[GuildDefaultMessageNotifications3["OnlyMentions"] = 1] = "OnlyMentions";
    })(GuildDefaultMessageNotifications2 || (exports.GuildDefaultMessageNotifications = GuildDefaultMessageNotifications2 = {}));
    var GuildExplicitContentFilter2;
    (function(GuildExplicitContentFilter3) {
      GuildExplicitContentFilter3[GuildExplicitContentFilter3["Disabled"] = 0] = "Disabled";
      GuildExplicitContentFilter3[GuildExplicitContentFilter3["MembersWithoutRoles"] = 1] = "MembersWithoutRoles";
      GuildExplicitContentFilter3[GuildExplicitContentFilter3["AllMembers"] = 2] = "AllMembers";
    })(GuildExplicitContentFilter2 || (exports.GuildExplicitContentFilter = GuildExplicitContentFilter2 = {}));
    var GuildMFALevel2;
    (function(GuildMFALevel3) {
      GuildMFALevel3[GuildMFALevel3["None"] = 0] = "None";
      GuildMFALevel3[GuildMFALevel3["Elevated"] = 1] = "Elevated";
    })(GuildMFALevel2 || (exports.GuildMFALevel = GuildMFALevel2 = {}));
    var GuildNSFWLevel2;
    (function(GuildNSFWLevel3) {
      GuildNSFWLevel3[GuildNSFWLevel3["Default"] = 0] = "Default";
      GuildNSFWLevel3[GuildNSFWLevel3["Explicit"] = 1] = "Explicit";
      GuildNSFWLevel3[GuildNSFWLevel3["Safe"] = 2] = "Safe";
      GuildNSFWLevel3[GuildNSFWLevel3["AgeRestricted"] = 3] = "AgeRestricted";
    })(GuildNSFWLevel2 || (exports.GuildNSFWLevel = GuildNSFWLevel2 = {}));
    var GuildVerificationLevel2;
    (function(GuildVerificationLevel3) {
      GuildVerificationLevel3[GuildVerificationLevel3["None"] = 0] = "None";
      GuildVerificationLevel3[GuildVerificationLevel3["Low"] = 1] = "Low";
      GuildVerificationLevel3[GuildVerificationLevel3["Medium"] = 2] = "Medium";
      GuildVerificationLevel3[GuildVerificationLevel3["High"] = 3] = "High";
      GuildVerificationLevel3[GuildVerificationLevel3["VeryHigh"] = 4] = "VeryHigh";
    })(GuildVerificationLevel2 || (exports.GuildVerificationLevel = GuildVerificationLevel2 = {}));
    var GuildPremiumTier2;
    (function(GuildPremiumTier3) {
      GuildPremiumTier3[GuildPremiumTier3["None"] = 0] = "None";
      GuildPremiumTier3[GuildPremiumTier3["Tier1"] = 1] = "Tier1";
      GuildPremiumTier3[GuildPremiumTier3["Tier2"] = 2] = "Tier2";
      GuildPremiumTier3[GuildPremiumTier3["Tier3"] = 3] = "Tier3";
    })(GuildPremiumTier2 || (exports.GuildPremiumTier = GuildPremiumTier2 = {}));
    var GuildHubType2;
    (function(GuildHubType3) {
      GuildHubType3[GuildHubType3["Default"] = 0] = "Default";
      GuildHubType3[GuildHubType3["HighSchool"] = 1] = "HighSchool";
      GuildHubType3[GuildHubType3["College"] = 2] = "College";
    })(GuildHubType2 || (exports.GuildHubType = GuildHubType2 = {}));
    var GuildSystemChannelFlags2;
    (function(GuildSystemChannelFlags3) {
      GuildSystemChannelFlags3[GuildSystemChannelFlags3["None"] = 0] = "None";
      GuildSystemChannelFlags3[GuildSystemChannelFlags3["SuppressJoinNotifications"] = 1] = "SuppressJoinNotifications";
      GuildSystemChannelFlags3[GuildSystemChannelFlags3["SuppressPremiumSubscriptions"] = 2] = "SuppressPremiumSubscriptions";
      GuildSystemChannelFlags3[GuildSystemChannelFlags3["SuppressGuildReminderNotifications"] = 4] = "SuppressGuildReminderNotifications";
      GuildSystemChannelFlags3[GuildSystemChannelFlags3["SuppressJoinNotificationReplies"] = 8] = "SuppressJoinNotificationReplies";
      GuildSystemChannelFlags3[GuildSystemChannelFlags3["SuppressRoleSubscriptionPurchaseNotifications"] = 16] = "SuppressRoleSubscriptionPurchaseNotifications";
      GuildSystemChannelFlags3[GuildSystemChannelFlags3["SuppressRoleSubscriptionPurchaseNotificationReplies"] = 32] = "SuppressRoleSubscriptionPurchaseNotificationReplies";
    })(GuildSystemChannelFlags2 || (exports.GuildSystemChannelFlags = GuildSystemChannelFlags2 = {}));
    var GuildFeature2;
    (function(GuildFeature3) {
      GuildFeature3["AnimatedBanner"] = "ANIMATED_BANNER";
      GuildFeature3["AnimatedIcon"] = "ANIMATED_ICON";
      GuildFeature3["ApplicationCommandPermissionsV2"] = "APPLICATION_COMMAND_PERMISSIONS_V2";
      GuildFeature3["AutoModeration"] = "AUTO_MODERATION";
      GuildFeature3["Banner"] = "BANNER";
      GuildFeature3["Community"] = "COMMUNITY";
      GuildFeature3["CreatorMonetizableProvisional"] = "CREATOR_MONETIZABLE_PROVISIONAL";
      GuildFeature3["CreatorStorePage"] = "CREATOR_STORE_PAGE";
      GuildFeature3["DeveloperSupportServer"] = "DEVELOPER_SUPPORT_SERVER";
      GuildFeature3["Discoverable"] = "DISCOVERABLE";
      GuildFeature3["EnhancedRoleColors"] = "ENHANCED_ROLE_COLORS";
      GuildFeature3["Featurable"] = "FEATURABLE";
      GuildFeature3["GuestsEnabled"] = "GUESTS_ENABLED";
      GuildFeature3["GuildTags"] = "GUILD_TAGS";
      GuildFeature3["HasDirectoryEntry"] = "HAS_DIRECTORY_ENTRY";
      GuildFeature3["Hub"] = "HUB";
      GuildFeature3["InvitesDisabled"] = "INVITES_DISABLED";
      GuildFeature3["InviteSplash"] = "INVITE_SPLASH";
      GuildFeature3["LinkedToHub"] = "LINKED_TO_HUB";
      GuildFeature3["MemberVerificationGateEnabled"] = "MEMBER_VERIFICATION_GATE_ENABLED";
      GuildFeature3["MonetizationEnabled"] = "MONETIZATION_ENABLED";
      GuildFeature3["MoreSoundboard"] = "MORE_SOUNDBOARD";
      GuildFeature3["MoreStickers"] = "MORE_STICKERS";
      GuildFeature3["News"] = "NEWS";
      GuildFeature3["Partnered"] = "PARTNERED";
      GuildFeature3["PinPermissionMigrationComplete"] = "PIN_PERMISSION_MIGRATION_COMPLETE";
      GuildFeature3["PreviewEnabled"] = "PREVIEW_ENABLED";
      GuildFeature3["PrivateThreads"] = "PRIVATE_THREADS";
      GuildFeature3["PruneRequiresAdmin"] = "PRUNE_REQUIRES_ADMIN";
      GuildFeature3["RaidAlertsDisabled"] = "RAID_ALERTS_DISABLED";
      GuildFeature3["RelayEnabled"] = "RELAY_ENABLED";
      GuildFeature3["RoleIcons"] = "ROLE_ICONS";
      GuildFeature3["RoleSubscriptionsAvailableForPurchase"] = "ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE";
      GuildFeature3["RoleSubscriptionsEnabled"] = "ROLE_SUBSCRIPTIONS_ENABLED";
      GuildFeature3["Soundboard"] = "SOUNDBOARD";
      GuildFeature3["TicketedEventsEnabled"] = "TICKETED_EVENTS_ENABLED";
      GuildFeature3["VanityURL"] = "VANITY_URL";
      GuildFeature3["Verified"] = "VERIFIED";
      GuildFeature3["VIPRegions"] = "VIP_REGIONS";
      GuildFeature3["WelcomeScreenEnabled"] = "WELCOME_SCREEN_ENABLED";
    })(GuildFeature2 || (exports.GuildFeature = GuildFeature2 = {}));
    var GuildMemberFlags2;
    (function(GuildMemberFlags3) {
      GuildMemberFlags3[GuildMemberFlags3["None"] = 0] = "None";
      GuildMemberFlags3[GuildMemberFlags3["DidRejoin"] = 1] = "DidRejoin";
      GuildMemberFlags3[GuildMemberFlags3["CompletedOnboarding"] = 2] = "CompletedOnboarding";
      GuildMemberFlags3[GuildMemberFlags3["BypassesVerification"] = 4] = "BypassesVerification";
      GuildMemberFlags3[GuildMemberFlags3["StartedOnboarding"] = 8] = "StartedOnboarding";
      GuildMemberFlags3[GuildMemberFlags3["IsGuest"] = 16] = "IsGuest";
      GuildMemberFlags3[GuildMemberFlags3["StartedHomeActions"] = 32] = "StartedHomeActions";
      GuildMemberFlags3[GuildMemberFlags3["CompletedHomeActions"] = 64] = "CompletedHomeActions";
      GuildMemberFlags3[GuildMemberFlags3["AutomodQuarantinedUsernameOrGuildNickname"] = 128] = "AutomodQuarantinedUsernameOrGuildNickname";
      GuildMemberFlags3[GuildMemberFlags3["AutomodQuarantinedBio"] = 256] = "AutomodQuarantinedBio";
      GuildMemberFlags3[GuildMemberFlags3["DmSettingsUpsellAcknowledged"] = 512] = "DmSettingsUpsellAcknowledged";
      GuildMemberFlags3[GuildMemberFlags3["AutoModQuarantinedGuildTag"] = 1024] = "AutoModQuarantinedGuildTag";
    })(GuildMemberFlags2 || (exports.GuildMemberFlags = GuildMemberFlags2 = {}));
    var IntegrationExpireBehavior2;
    (function(IntegrationExpireBehavior3) {
      IntegrationExpireBehavior3[IntegrationExpireBehavior3["RemoveRole"] = 0] = "RemoveRole";
      IntegrationExpireBehavior3[IntegrationExpireBehavior3["Kick"] = 1] = "Kick";
    })(IntegrationExpireBehavior2 || (exports.IntegrationExpireBehavior = IntegrationExpireBehavior2 = {}));
    var GuildWidgetStyle2;
    (function(GuildWidgetStyle3) {
      GuildWidgetStyle3["Shield"] = "shield";
      GuildWidgetStyle3["Banner1"] = "banner1";
      GuildWidgetStyle3["Banner2"] = "banner2";
      GuildWidgetStyle3["Banner3"] = "banner3";
      GuildWidgetStyle3["Banner4"] = "banner4";
    })(GuildWidgetStyle2 || (exports.GuildWidgetStyle = GuildWidgetStyle2 = {}));
    var MembershipScreeningFieldType2;
    (function(MembershipScreeningFieldType3) {
      MembershipScreeningFieldType3["Terms"] = "TERMS";
    })(MembershipScreeningFieldType2 || (exports.MembershipScreeningFieldType = MembershipScreeningFieldType2 = {}));
    var GuildOnboardingMode2;
    (function(GuildOnboardingMode3) {
      GuildOnboardingMode3[GuildOnboardingMode3["OnboardingDefault"] = 0] = "OnboardingDefault";
      GuildOnboardingMode3[GuildOnboardingMode3["OnboardingAdvanced"] = 1] = "OnboardingAdvanced";
    })(GuildOnboardingMode2 || (exports.GuildOnboardingMode = GuildOnboardingMode2 = {}));
    var GuildOnboardingPromptType2;
    (function(GuildOnboardingPromptType3) {
      GuildOnboardingPromptType3[GuildOnboardingPromptType3["MultipleChoice"] = 0] = "MultipleChoice";
      GuildOnboardingPromptType3[GuildOnboardingPromptType3["Dropdown"] = 1] = "Dropdown";
    })(GuildOnboardingPromptType2 || (exports.GuildOnboardingPromptType = GuildOnboardingPromptType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/guildScheduledEvent.js
var require_guildScheduledEvent = __commonJS({
  "node_modules/discord-api-types/payloads/v10/guildScheduledEvent.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GuildScheduledEventPrivacyLevel = exports.GuildScheduledEventStatus = exports.GuildScheduledEventEntityType = exports.GuildScheduledEventRecurrenceRuleMonth = exports.GuildScheduledEventRecurrenceRuleWeekday = exports.GuildScheduledEventRecurrenceRuleFrequency = void 0;
    var GuildScheduledEventRecurrenceRuleFrequency2;
    (function(GuildScheduledEventRecurrenceRuleFrequency3) {
      GuildScheduledEventRecurrenceRuleFrequency3[GuildScheduledEventRecurrenceRuleFrequency3["Yearly"] = 0] = "Yearly";
      GuildScheduledEventRecurrenceRuleFrequency3[GuildScheduledEventRecurrenceRuleFrequency3["Monthly"] = 1] = "Monthly";
      GuildScheduledEventRecurrenceRuleFrequency3[GuildScheduledEventRecurrenceRuleFrequency3["Weekly"] = 2] = "Weekly";
      GuildScheduledEventRecurrenceRuleFrequency3[GuildScheduledEventRecurrenceRuleFrequency3["Daily"] = 3] = "Daily";
    })(GuildScheduledEventRecurrenceRuleFrequency2 || (exports.GuildScheduledEventRecurrenceRuleFrequency = GuildScheduledEventRecurrenceRuleFrequency2 = {}));
    var GuildScheduledEventRecurrenceRuleWeekday2;
    (function(GuildScheduledEventRecurrenceRuleWeekday3) {
      GuildScheduledEventRecurrenceRuleWeekday3[GuildScheduledEventRecurrenceRuleWeekday3["Monday"] = 0] = "Monday";
      GuildScheduledEventRecurrenceRuleWeekday3[GuildScheduledEventRecurrenceRuleWeekday3["Tuesday"] = 1] = "Tuesday";
      GuildScheduledEventRecurrenceRuleWeekday3[GuildScheduledEventRecurrenceRuleWeekday3["Wednesday"] = 2] = "Wednesday";
      GuildScheduledEventRecurrenceRuleWeekday3[GuildScheduledEventRecurrenceRuleWeekday3["Thursday"] = 3] = "Thursday";
      GuildScheduledEventRecurrenceRuleWeekday3[GuildScheduledEventRecurrenceRuleWeekday3["Friday"] = 4] = "Friday";
      GuildScheduledEventRecurrenceRuleWeekday3[GuildScheduledEventRecurrenceRuleWeekday3["Saturday"] = 5] = "Saturday";
      GuildScheduledEventRecurrenceRuleWeekday3[GuildScheduledEventRecurrenceRuleWeekday3["Sunday"] = 6] = "Sunday";
    })(GuildScheduledEventRecurrenceRuleWeekday2 || (exports.GuildScheduledEventRecurrenceRuleWeekday = GuildScheduledEventRecurrenceRuleWeekday2 = {}));
    var GuildScheduledEventRecurrenceRuleMonth2;
    (function(GuildScheduledEventRecurrenceRuleMonth3) {
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["January"] = 1] = "January";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["February"] = 2] = "February";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["March"] = 3] = "March";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["April"] = 4] = "April";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["May"] = 5] = "May";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["June"] = 6] = "June";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["July"] = 7] = "July";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["August"] = 8] = "August";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["September"] = 9] = "September";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["October"] = 10] = "October";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["November"] = 11] = "November";
      GuildScheduledEventRecurrenceRuleMonth3[GuildScheduledEventRecurrenceRuleMonth3["December"] = 12] = "December";
    })(GuildScheduledEventRecurrenceRuleMonth2 || (exports.GuildScheduledEventRecurrenceRuleMonth = GuildScheduledEventRecurrenceRuleMonth2 = {}));
    var GuildScheduledEventEntityType2;
    (function(GuildScheduledEventEntityType3) {
      GuildScheduledEventEntityType3[GuildScheduledEventEntityType3["StageInstance"] = 1] = "StageInstance";
      GuildScheduledEventEntityType3[GuildScheduledEventEntityType3["Voice"] = 2] = "Voice";
      GuildScheduledEventEntityType3[GuildScheduledEventEntityType3["External"] = 3] = "External";
    })(GuildScheduledEventEntityType2 || (exports.GuildScheduledEventEntityType = GuildScheduledEventEntityType2 = {}));
    var GuildScheduledEventStatus2;
    (function(GuildScheduledEventStatus3) {
      GuildScheduledEventStatus3[GuildScheduledEventStatus3["Scheduled"] = 1] = "Scheduled";
      GuildScheduledEventStatus3[GuildScheduledEventStatus3["Active"] = 2] = "Active";
      GuildScheduledEventStatus3[GuildScheduledEventStatus3["Completed"] = 3] = "Completed";
      GuildScheduledEventStatus3[GuildScheduledEventStatus3["Canceled"] = 4] = "Canceled";
    })(GuildScheduledEventStatus2 || (exports.GuildScheduledEventStatus = GuildScheduledEventStatus2 = {}));
    var GuildScheduledEventPrivacyLevel2;
    (function(GuildScheduledEventPrivacyLevel3) {
      GuildScheduledEventPrivacyLevel3[GuildScheduledEventPrivacyLevel3["GuildOnly"] = 2] = "GuildOnly";
    })(GuildScheduledEventPrivacyLevel2 || (exports.GuildScheduledEventPrivacyLevel = GuildScheduledEventPrivacyLevel2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/_interactions/_applicationCommands/_chatInput/shared.js
var require_shared = __commonJS({
  "node_modules/discord-api-types/payloads/v10/_interactions/_applicationCommands/_chatInput/shared.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ApplicationCommandOptionType = void 0;
    var ApplicationCommandOptionType2;
    (function(ApplicationCommandOptionType3) {
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["Subcommand"] = 1] = "Subcommand";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["SubcommandGroup"] = 2] = "SubcommandGroup";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["String"] = 3] = "String";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["Integer"] = 4] = "Integer";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["Boolean"] = 5] = "Boolean";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["User"] = 6] = "User";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["Channel"] = 7] = "Channel";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["Role"] = 8] = "Role";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["Mentionable"] = 9] = "Mentionable";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["Number"] = 10] = "Number";
      ApplicationCommandOptionType3[ApplicationCommandOptionType3["Attachment"] = 11] = "Attachment";
    })(ApplicationCommandOptionType2 || (exports.ApplicationCommandOptionType = ApplicationCommandOptionType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/_interactions/_applicationCommands/chatInput.js
var require_chatInput = __commonJS({
  "node_modules/discord-api-types/payloads/v10/_interactions/_applicationCommands/chatInput.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m3, k2);
      if (!desc || ("get" in desc ? !m3.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: /* @__PURE__ */ __name(function() {
          return m3[k2];
        }, "get") };
      }
      Object.defineProperty(o3, k22, desc);
    }) : (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o3[k22] = m3[k2];
    }));
    var __exportStar = exports && exports.__exportStar || function(m3, exports2) {
      for (var p3 in m3) if (p3 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p3)) __createBinding(exports2, m3, p3);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_shared(), exports);
  }
});

// node_modules/discord-api-types/payloads/v10/_interactions/_applicationCommands/permissions.js
var require_permissions = __commonJS({
  "node_modules/discord-api-types/payloads/v10/_interactions/_applicationCommands/permissions.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.APIApplicationCommandPermissionsConstant = exports.ApplicationCommandPermissionType = void 0;
    var ApplicationCommandPermissionType2;
    (function(ApplicationCommandPermissionType3) {
      ApplicationCommandPermissionType3[ApplicationCommandPermissionType3["Role"] = 1] = "Role";
      ApplicationCommandPermissionType3[ApplicationCommandPermissionType3["User"] = 2] = "User";
      ApplicationCommandPermissionType3[ApplicationCommandPermissionType3["Channel"] = 3] = "Channel";
    })(ApplicationCommandPermissionType2 || (exports.ApplicationCommandPermissionType = ApplicationCommandPermissionType2 = {}));
    exports.APIApplicationCommandPermissionsConstant = {
      // eslint-disable-next-line unicorn/prefer-native-coercion-functions
      Everyone: /* @__PURE__ */ __name((guildId) => String(guildId), "Everyone"),
      AllChannels: /* @__PURE__ */ __name((guildId) => String(BigInt(guildId) - 1n), "AllChannels")
    };
  }
});

// node_modules/discord-api-types/payloads/v10/_interactions/applicationCommands.js
var require_applicationCommands = __commonJS({
  "node_modules/discord-api-types/payloads/v10/_interactions/applicationCommands.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m3, k2);
      if (!desc || ("get" in desc ? !m3.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: /* @__PURE__ */ __name(function() {
          return m3[k2];
        }, "get") };
      }
      Object.defineProperty(o3, k22, desc);
    }) : (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o3[k22] = m3[k2];
    }));
    var __exportStar = exports && exports.__exportStar || function(m3, exports2) {
      for (var p3 in m3) if (p3 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p3)) __createBinding(exports2, m3, p3);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EntryPointCommandHandlerType = exports.InteractionContextType = exports.ApplicationIntegrationType = exports.ApplicationCommandType = void 0;
    __exportStar(require_chatInput(), exports);
    __exportStar(require_permissions(), exports);
    var ApplicationCommandType2;
    (function(ApplicationCommandType3) {
      ApplicationCommandType3[ApplicationCommandType3["ChatInput"] = 1] = "ChatInput";
      ApplicationCommandType3[ApplicationCommandType3["User"] = 2] = "User";
      ApplicationCommandType3[ApplicationCommandType3["Message"] = 3] = "Message";
      ApplicationCommandType3[ApplicationCommandType3["PrimaryEntryPoint"] = 4] = "PrimaryEntryPoint";
    })(ApplicationCommandType2 || (exports.ApplicationCommandType = ApplicationCommandType2 = {}));
    var ApplicationIntegrationType2;
    (function(ApplicationIntegrationType3) {
      ApplicationIntegrationType3[ApplicationIntegrationType3["GuildInstall"] = 0] = "GuildInstall";
      ApplicationIntegrationType3[ApplicationIntegrationType3["UserInstall"] = 1] = "UserInstall";
    })(ApplicationIntegrationType2 || (exports.ApplicationIntegrationType = ApplicationIntegrationType2 = {}));
    var InteractionContextType2;
    (function(InteractionContextType3) {
      InteractionContextType3[InteractionContextType3["Guild"] = 0] = "Guild";
      InteractionContextType3[InteractionContextType3["BotDM"] = 1] = "BotDM";
      InteractionContextType3[InteractionContextType3["PrivateChannel"] = 2] = "PrivateChannel";
    })(InteractionContextType2 || (exports.InteractionContextType = InteractionContextType2 = {}));
    var EntryPointCommandHandlerType2;
    (function(EntryPointCommandHandlerType3) {
      EntryPointCommandHandlerType3[EntryPointCommandHandlerType3["AppHandler"] = 1] = "AppHandler";
      EntryPointCommandHandlerType3[EntryPointCommandHandlerType3["DiscordLaunchActivity"] = 2] = "DiscordLaunchActivity";
    })(EntryPointCommandHandlerType2 || (exports.EntryPointCommandHandlerType = EntryPointCommandHandlerType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/_interactions/responses.js
var require_responses = __commonJS({
  "node_modules/discord-api-types/payloads/v10/_interactions/responses.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.InteractionResponseType = exports.InteractionType = void 0;
    var InteractionType2;
    (function(InteractionType3) {
      InteractionType3[InteractionType3["Ping"] = 1] = "Ping";
      InteractionType3[InteractionType3["ApplicationCommand"] = 2] = "ApplicationCommand";
      InteractionType3[InteractionType3["MessageComponent"] = 3] = "MessageComponent";
      InteractionType3[InteractionType3["ApplicationCommandAutocomplete"] = 4] = "ApplicationCommandAutocomplete";
      InteractionType3[InteractionType3["ModalSubmit"] = 5] = "ModalSubmit";
    })(InteractionType2 || (exports.InteractionType = InteractionType2 = {}));
    var InteractionResponseType2;
    (function(InteractionResponseType3) {
      InteractionResponseType3[InteractionResponseType3["Pong"] = 1] = "Pong";
      InteractionResponseType3[InteractionResponseType3["ChannelMessageWithSource"] = 4] = "ChannelMessageWithSource";
      InteractionResponseType3[InteractionResponseType3["DeferredChannelMessageWithSource"] = 5] = "DeferredChannelMessageWithSource";
      InteractionResponseType3[InteractionResponseType3["DeferredMessageUpdate"] = 6] = "DeferredMessageUpdate";
      InteractionResponseType3[InteractionResponseType3["UpdateMessage"] = 7] = "UpdateMessage";
      InteractionResponseType3[InteractionResponseType3["ApplicationCommandAutocompleteResult"] = 8] = "ApplicationCommandAutocompleteResult";
      InteractionResponseType3[InteractionResponseType3["Modal"] = 9] = "Modal";
      InteractionResponseType3[InteractionResponseType3["PremiumRequired"] = 10] = "PremiumRequired";
      InteractionResponseType3[InteractionResponseType3["LaunchActivity"] = 12] = "LaunchActivity";
    })(InteractionResponseType2 || (exports.InteractionResponseType = InteractionResponseType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/interactions.js
var require_interactions = __commonJS({
  "node_modules/discord-api-types/payloads/v10/interactions.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m3, k2);
      if (!desc || ("get" in desc ? !m3.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: /* @__PURE__ */ __name(function() {
          return m3[k2];
        }, "get") };
      }
      Object.defineProperty(o3, k22, desc);
    }) : (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o3[k22] = m3[k2];
    }));
    var __exportStar = exports && exports.__exportStar || function(m3, exports2) {
      for (var p3 in m3) if (p3 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p3)) __createBinding(exports2, m3, p3);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_applicationCommands(), exports);
    __exportStar(require_responses(), exports);
  }
});

// node_modules/discord-api-types/payloads/v10/invite.js
var require_invite = __commonJS({
  "node_modules/discord-api-types/payloads/v10/invite.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.InviteTargetType = exports.InviteType = exports.InviteFlags = void 0;
    var InviteFlags2;
    (function(InviteFlags3) {
      InviteFlags3[InviteFlags3["None"] = 0] = "None";
      InviteFlags3[InviteFlags3["IsGuestInvite"] = 1] = "IsGuestInvite";
    })(InviteFlags2 || (exports.InviteFlags = InviteFlags2 = {}));
    var InviteType2;
    (function(InviteType3) {
      InviteType3[InviteType3["Guild"] = 0] = "Guild";
      InviteType3[InviteType3["GroupDM"] = 1] = "GroupDM";
      InviteType3[InviteType3["Friend"] = 2] = "Friend";
    })(InviteType2 || (exports.InviteType = InviteType2 = {}));
    var InviteTargetType2;
    (function(InviteTargetType3) {
      InviteTargetType3[InviteTargetType3["Stream"] = 1] = "Stream";
      InviteTargetType3[InviteTargetType3["EmbeddedApplication"] = 2] = "EmbeddedApplication";
    })(InviteTargetType2 || (exports.InviteTargetType = InviteTargetType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/message.js
var require_message = __commonJS({
  "node_modules/discord-api-types/payloads/v10/message.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MessageSearchSortMode = exports.MessageSearchEmbedType = exports.MessageSearchHasType = exports.MessageSearchAuthorType = exports.SeparatorSpacingSize = exports.UnfurledMediaItemFlags = exports.UnfurledMediaItemContentScanMetadataFlags = exports.UnfurledMediaItemLoadingState = exports.SelectMenuDefaultValueType = exports.TextInputStyle = exports.ButtonStyle = exports.ComponentType = exports.AllowedMentionsTypes = exports.AttachmentFlags = exports.EmbedMediaFlags = exports.EmbedFlags = exports.EmbedType = exports.BaseThemeType = exports.MessageFlags = exports.MessageReferenceType = exports.MessageActivityType = exports.MessageType = void 0;
    var MessageType2;
    (function(MessageType3) {
      MessageType3[MessageType3["Default"] = 0] = "Default";
      MessageType3[MessageType3["RecipientAdd"] = 1] = "RecipientAdd";
      MessageType3[MessageType3["RecipientRemove"] = 2] = "RecipientRemove";
      MessageType3[MessageType3["Call"] = 3] = "Call";
      MessageType3[MessageType3["ChannelNameChange"] = 4] = "ChannelNameChange";
      MessageType3[MessageType3["ChannelIconChange"] = 5] = "ChannelIconChange";
      MessageType3[MessageType3["ChannelPinnedMessage"] = 6] = "ChannelPinnedMessage";
      MessageType3[MessageType3["UserJoin"] = 7] = "UserJoin";
      MessageType3[MessageType3["GuildBoost"] = 8] = "GuildBoost";
      MessageType3[MessageType3["GuildBoostTier1"] = 9] = "GuildBoostTier1";
      MessageType3[MessageType3["GuildBoostTier2"] = 10] = "GuildBoostTier2";
      MessageType3[MessageType3["GuildBoostTier3"] = 11] = "GuildBoostTier3";
      MessageType3[MessageType3["ChannelFollowAdd"] = 12] = "ChannelFollowAdd";
      MessageType3[MessageType3["GuildDiscoveryDisqualified"] = 14] = "GuildDiscoveryDisqualified";
      MessageType3[MessageType3["GuildDiscoveryRequalified"] = 15] = "GuildDiscoveryRequalified";
      MessageType3[MessageType3["GuildDiscoveryGracePeriodInitialWarning"] = 16] = "GuildDiscoveryGracePeriodInitialWarning";
      MessageType3[MessageType3["GuildDiscoveryGracePeriodFinalWarning"] = 17] = "GuildDiscoveryGracePeriodFinalWarning";
      MessageType3[MessageType3["ThreadCreated"] = 18] = "ThreadCreated";
      MessageType3[MessageType3["Reply"] = 19] = "Reply";
      MessageType3[MessageType3["ChatInputCommand"] = 20] = "ChatInputCommand";
      MessageType3[MessageType3["ThreadStarterMessage"] = 21] = "ThreadStarterMessage";
      MessageType3[MessageType3["GuildInviteReminder"] = 22] = "GuildInviteReminder";
      MessageType3[MessageType3["ContextMenuCommand"] = 23] = "ContextMenuCommand";
      MessageType3[MessageType3["AutoModerationAction"] = 24] = "AutoModerationAction";
      MessageType3[MessageType3["RoleSubscriptionPurchase"] = 25] = "RoleSubscriptionPurchase";
      MessageType3[MessageType3["InteractionPremiumUpsell"] = 26] = "InteractionPremiumUpsell";
      MessageType3[MessageType3["StageStart"] = 27] = "StageStart";
      MessageType3[MessageType3["StageEnd"] = 28] = "StageEnd";
      MessageType3[MessageType3["StageSpeaker"] = 29] = "StageSpeaker";
      MessageType3[MessageType3["StageRaiseHand"] = 30] = "StageRaiseHand";
      MessageType3[MessageType3["StageTopic"] = 31] = "StageTopic";
      MessageType3[MessageType3["GuildApplicationPremiumSubscription"] = 32] = "GuildApplicationPremiumSubscription";
      MessageType3[MessageType3["GuildIncidentAlertModeEnabled"] = 36] = "GuildIncidentAlertModeEnabled";
      MessageType3[MessageType3["GuildIncidentAlertModeDisabled"] = 37] = "GuildIncidentAlertModeDisabled";
      MessageType3[MessageType3["GuildIncidentReportRaid"] = 38] = "GuildIncidentReportRaid";
      MessageType3[MessageType3["GuildIncidentReportFalseAlarm"] = 39] = "GuildIncidentReportFalseAlarm";
      MessageType3[MessageType3["PurchaseNotification"] = 44] = "PurchaseNotification";
      MessageType3[MessageType3["PollResult"] = 46] = "PollResult";
    })(MessageType2 || (exports.MessageType = MessageType2 = {}));
    var MessageActivityType2;
    (function(MessageActivityType3) {
      MessageActivityType3[MessageActivityType3["Join"] = 1] = "Join";
      MessageActivityType3[MessageActivityType3["Spectate"] = 2] = "Spectate";
      MessageActivityType3[MessageActivityType3["Listen"] = 3] = "Listen";
      MessageActivityType3[MessageActivityType3["JoinRequest"] = 5] = "JoinRequest";
      MessageActivityType3[MessageActivityType3["StreamRequest"] = 6] = "StreamRequest";
    })(MessageActivityType2 || (exports.MessageActivityType = MessageActivityType2 = {}));
    var MessageReferenceType2;
    (function(MessageReferenceType3) {
      MessageReferenceType3[MessageReferenceType3["Default"] = 0] = "Default";
      MessageReferenceType3[MessageReferenceType3["Forward"] = 1] = "Forward";
    })(MessageReferenceType2 || (exports.MessageReferenceType = MessageReferenceType2 = {}));
    var MessageFlags2;
    (function(MessageFlags3) {
      MessageFlags3[MessageFlags3["None"] = 0] = "None";
      MessageFlags3[MessageFlags3["Crossposted"] = 1] = "Crossposted";
      MessageFlags3[MessageFlags3["IsCrosspost"] = 2] = "IsCrosspost";
      MessageFlags3[MessageFlags3["SuppressEmbeds"] = 4] = "SuppressEmbeds";
      MessageFlags3[MessageFlags3["SourceMessageDeleted"] = 8] = "SourceMessageDeleted";
      MessageFlags3[MessageFlags3["Urgent"] = 16] = "Urgent";
      MessageFlags3[MessageFlags3["HasThread"] = 32] = "HasThread";
      MessageFlags3[MessageFlags3["Ephemeral"] = 64] = "Ephemeral";
      MessageFlags3[MessageFlags3["Loading"] = 128] = "Loading";
      MessageFlags3[MessageFlags3["FailedToMentionSomeRolesInThread"] = 256] = "FailedToMentionSomeRolesInThread";
      MessageFlags3[MessageFlags3["ShouldShowLinkNotDiscordWarning"] = 1024] = "ShouldShowLinkNotDiscordWarning";
      MessageFlags3[MessageFlags3["SuppressNotifications"] = 4096] = "SuppressNotifications";
      MessageFlags3[MessageFlags3["IsVoiceMessage"] = 8192] = "IsVoiceMessage";
      MessageFlags3[MessageFlags3["HasSnapshot"] = 16384] = "HasSnapshot";
      MessageFlags3[MessageFlags3["IsComponentsV2"] = 32768] = "IsComponentsV2";
    })(MessageFlags2 || (exports.MessageFlags = MessageFlags2 = {}));
    var BaseThemeType2;
    (function(BaseThemeType3) {
      BaseThemeType3[BaseThemeType3["Unset"] = 0] = "Unset";
      BaseThemeType3[BaseThemeType3["Dark"] = 1] = "Dark";
      BaseThemeType3[BaseThemeType3["Light"] = 2] = "Light";
      BaseThemeType3[BaseThemeType3["Darker"] = 3] = "Darker";
      BaseThemeType3[BaseThemeType3["Midnight"] = 4] = "Midnight";
    })(BaseThemeType2 || (exports.BaseThemeType = BaseThemeType2 = {}));
    var EmbedType2;
    (function(EmbedType3) {
      EmbedType3["Rich"] = "rich";
      EmbedType3["Image"] = "image";
      EmbedType3["Video"] = "video";
      EmbedType3["GIFV"] = "gifv";
      EmbedType3["Article"] = "article";
      EmbedType3["Link"] = "link";
      EmbedType3["AutoModerationMessage"] = "auto_moderation_message";
      EmbedType3["PollResult"] = "poll_result";
      EmbedType3["Components"] = "components";
    })(EmbedType2 || (exports.EmbedType = EmbedType2 = {}));
    var EmbedFlags2;
    (function(EmbedFlags3) {
      EmbedFlags3[EmbedFlags3["None"] = 0] = "None";
      EmbedFlags3[EmbedFlags3["ContainsExplicitContent"] = 16] = "ContainsExplicitContent";
      EmbedFlags3[EmbedFlags3["IsContentInventoryEntry"] = 32] = "IsContentInventoryEntry";
      EmbedFlags3[EmbedFlags3["ContainsGoreContent"] = 64] = "ContainsGoreContent";
      EmbedFlags3[EmbedFlags3["ContainsSelfHarmContent"] = 128] = "ContainsSelfHarmContent";
    })(EmbedFlags2 || (exports.EmbedFlags = EmbedFlags2 = {}));
    var EmbedMediaFlags2;
    (function(EmbedMediaFlags3) {
      EmbedMediaFlags3[EmbedMediaFlags3["None"] = 0] = "None";
      EmbedMediaFlags3[EmbedMediaFlags3["IsAnimated"] = 32] = "IsAnimated";
    })(EmbedMediaFlags2 || (exports.EmbedMediaFlags = EmbedMediaFlags2 = {}));
    var AttachmentFlags2;
    (function(AttachmentFlags3) {
      AttachmentFlags3[AttachmentFlags3["None"] = 0] = "None";
      AttachmentFlags3[AttachmentFlags3["IsClip"] = 1] = "IsClip";
      AttachmentFlags3[AttachmentFlags3["IsThumbnail"] = 2] = "IsThumbnail";
      AttachmentFlags3[AttachmentFlags3["IsRemix"] = 4] = "IsRemix";
      AttachmentFlags3[AttachmentFlags3["IsSpoiler"] = 8] = "IsSpoiler";
      AttachmentFlags3[AttachmentFlags3["ContainsExplicitContent"] = 16] = "ContainsExplicitContent";
      AttachmentFlags3[AttachmentFlags3["IsAnimated"] = 32] = "IsAnimated";
      AttachmentFlags3[AttachmentFlags3["ContainsGoreContent"] = 64] = "ContainsGoreContent";
      AttachmentFlags3[AttachmentFlags3["ContainsSelfHarmContent"] = 128] = "ContainsSelfHarmContent";
    })(AttachmentFlags2 || (exports.AttachmentFlags = AttachmentFlags2 = {}));
    var AllowedMentionsTypes2;
    (function(AllowedMentionsTypes3) {
      AllowedMentionsTypes3["Everyone"] = "everyone";
      AllowedMentionsTypes3["Role"] = "roles";
      AllowedMentionsTypes3["User"] = "users";
    })(AllowedMentionsTypes2 || (exports.AllowedMentionsTypes = AllowedMentionsTypes2 = {}));
    var ComponentType2;
    (function(ComponentType3) {
      ComponentType3[ComponentType3["ActionRow"] = 1] = "ActionRow";
      ComponentType3[ComponentType3["Button"] = 2] = "Button";
      ComponentType3[ComponentType3["StringSelect"] = 3] = "StringSelect";
      ComponentType3[ComponentType3["TextInput"] = 4] = "TextInput";
      ComponentType3[ComponentType3["UserSelect"] = 5] = "UserSelect";
      ComponentType3[ComponentType3["RoleSelect"] = 6] = "RoleSelect";
      ComponentType3[ComponentType3["MentionableSelect"] = 7] = "MentionableSelect";
      ComponentType3[ComponentType3["ChannelSelect"] = 8] = "ChannelSelect";
      ComponentType3[ComponentType3["Section"] = 9] = "Section";
      ComponentType3[ComponentType3["TextDisplay"] = 10] = "TextDisplay";
      ComponentType3[ComponentType3["Thumbnail"] = 11] = "Thumbnail";
      ComponentType3[ComponentType3["MediaGallery"] = 12] = "MediaGallery";
      ComponentType3[ComponentType3["File"] = 13] = "File";
      ComponentType3[ComponentType3["Separator"] = 14] = "Separator";
      ComponentType3[ComponentType3["ContentInventoryEntry"] = 16] = "ContentInventoryEntry";
      ComponentType3[ComponentType3["Container"] = 17] = "Container";
      ComponentType3[ComponentType3["Label"] = 18] = "Label";
      ComponentType3[ComponentType3["FileUpload"] = 19] = "FileUpload";
      ComponentType3[ComponentType3["RadioGroup"] = 21] = "RadioGroup";
      ComponentType3[ComponentType3["CheckboxGroup"] = 22] = "CheckboxGroup";
      ComponentType3[ComponentType3["Checkbox"] = 23] = "Checkbox";
      ComponentType3[ComponentType3["SelectMenu"] = 3] = "SelectMenu";
    })(ComponentType2 || (exports.ComponentType = ComponentType2 = {}));
    var ButtonStyle2;
    (function(ButtonStyle3) {
      ButtonStyle3[ButtonStyle3["Primary"] = 1] = "Primary";
      ButtonStyle3[ButtonStyle3["Secondary"] = 2] = "Secondary";
      ButtonStyle3[ButtonStyle3["Success"] = 3] = "Success";
      ButtonStyle3[ButtonStyle3["Danger"] = 4] = "Danger";
      ButtonStyle3[ButtonStyle3["Link"] = 5] = "Link";
      ButtonStyle3[ButtonStyle3["Premium"] = 6] = "Premium";
    })(ButtonStyle2 || (exports.ButtonStyle = ButtonStyle2 = {}));
    var TextInputStyle2;
    (function(TextInputStyle3) {
      TextInputStyle3[TextInputStyle3["Short"] = 1] = "Short";
      TextInputStyle3[TextInputStyle3["Paragraph"] = 2] = "Paragraph";
    })(TextInputStyle2 || (exports.TextInputStyle = TextInputStyle2 = {}));
    var SelectMenuDefaultValueType2;
    (function(SelectMenuDefaultValueType3) {
      SelectMenuDefaultValueType3["Channel"] = "channel";
      SelectMenuDefaultValueType3["Role"] = "role";
      SelectMenuDefaultValueType3["User"] = "user";
    })(SelectMenuDefaultValueType2 || (exports.SelectMenuDefaultValueType = SelectMenuDefaultValueType2 = {}));
    var UnfurledMediaItemLoadingState2;
    (function(UnfurledMediaItemLoadingState3) {
      UnfurledMediaItemLoadingState3[UnfurledMediaItemLoadingState3["Unknown"] = 0] = "Unknown";
      UnfurledMediaItemLoadingState3[UnfurledMediaItemLoadingState3["Loading"] = 1] = "Loading";
      UnfurledMediaItemLoadingState3[UnfurledMediaItemLoadingState3["LoadedSuccess"] = 2] = "LoadedSuccess";
      UnfurledMediaItemLoadingState3[UnfurledMediaItemLoadingState3["LoadedNotFound"] = 3] = "LoadedNotFound";
    })(UnfurledMediaItemLoadingState2 || (exports.UnfurledMediaItemLoadingState = UnfurledMediaItemLoadingState2 = {}));
    var UnfurledMediaItemContentScanMetadataFlags2;
    (function(UnfurledMediaItemContentScanMetadataFlags3) {
      UnfurledMediaItemContentScanMetadataFlags3[UnfurledMediaItemContentScanMetadataFlags3["None"] = 0] = "None";
      UnfurledMediaItemContentScanMetadataFlags3[UnfurledMediaItemContentScanMetadataFlags3["IsExplicitContent"] = 1] = "IsExplicitContent";
      UnfurledMediaItemContentScanMetadataFlags3[UnfurledMediaItemContentScanMetadataFlags3["IsGoreContent"] = 2] = "IsGoreContent";
      UnfurledMediaItemContentScanMetadataFlags3[UnfurledMediaItemContentScanMetadataFlags3["IsSelfHarmContent"] = 4] = "IsSelfHarmContent";
    })(UnfurledMediaItemContentScanMetadataFlags2 || (exports.UnfurledMediaItemContentScanMetadataFlags = UnfurledMediaItemContentScanMetadataFlags2 = {}));
    var UnfurledMediaItemFlags2;
    (function(UnfurledMediaItemFlags3) {
      UnfurledMediaItemFlags3[UnfurledMediaItemFlags3["None"] = 0] = "None";
      UnfurledMediaItemFlags3[UnfurledMediaItemFlags3["IsAnimated"] = 1] = "IsAnimated";
    })(UnfurledMediaItemFlags2 || (exports.UnfurledMediaItemFlags = UnfurledMediaItemFlags2 = {}));
    var SeparatorSpacingSize2;
    (function(SeparatorSpacingSize3) {
      SeparatorSpacingSize3[SeparatorSpacingSize3["Small"] = 1] = "Small";
      SeparatorSpacingSize3[SeparatorSpacingSize3["Large"] = 2] = "Large";
    })(SeparatorSpacingSize2 || (exports.SeparatorSpacingSize = SeparatorSpacingSize2 = {}));
    var MessageSearchAuthorType2;
    (function(MessageSearchAuthorType3) {
      MessageSearchAuthorType3["User"] = "user";
      MessageSearchAuthorType3["Bot"] = "bot";
      MessageSearchAuthorType3["Webhook"] = "webhook";
      MessageSearchAuthorType3["NotUser"] = "-user";
      MessageSearchAuthorType3["NotBot"] = "-bot";
      MessageSearchAuthorType3["NotWebhook"] = "-webhook";
    })(MessageSearchAuthorType2 || (exports.MessageSearchAuthorType = MessageSearchAuthorType2 = {}));
    var MessageSearchHasType2;
    (function(MessageSearchHasType3) {
      MessageSearchHasType3["Image"] = "image";
      MessageSearchHasType3["Sound"] = "sound";
      MessageSearchHasType3["Video"] = "video";
      MessageSearchHasType3["File"] = "file";
      MessageSearchHasType3["Sticker"] = "sticker";
      MessageSearchHasType3["Embed"] = "embed";
      MessageSearchHasType3["Link"] = "link";
      MessageSearchHasType3["Poll"] = "poll";
      MessageSearchHasType3["Snapshot"] = "snapshot";
      MessageSearchHasType3["NotImage"] = "-image";
      MessageSearchHasType3["NotSound"] = "-sound";
      MessageSearchHasType3["NotVideo"] = "-video";
      MessageSearchHasType3["NotFile"] = "-file";
      MessageSearchHasType3["NotSticker"] = "-sticker";
      MessageSearchHasType3["NotEmbed"] = "-embed";
      MessageSearchHasType3["NotLink"] = "-link";
      MessageSearchHasType3["NotPoll"] = "-poll";
      MessageSearchHasType3["NotSnapshot"] = "-snapshot";
    })(MessageSearchHasType2 || (exports.MessageSearchHasType = MessageSearchHasType2 = {}));
    var MessageSearchEmbedType2;
    (function(MessageSearchEmbedType3) {
      MessageSearchEmbedType3["Image"] = "image";
      MessageSearchEmbedType3["Video"] = "video";
      MessageSearchEmbedType3["Gif"] = "gif";
      MessageSearchEmbedType3["Sound"] = "sound";
      MessageSearchEmbedType3["Article"] = "article";
    })(MessageSearchEmbedType2 || (exports.MessageSearchEmbedType = MessageSearchEmbedType2 = {}));
    var MessageSearchSortMode2;
    (function(MessageSearchSortMode3) {
      MessageSearchSortMode3["Timestamp"] = "timestamp";
      MessageSearchSortMode3["Relevance"] = "relevance";
    })(MessageSearchSortMode2 || (exports.MessageSearchSortMode = MessageSearchSortMode2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/monetization.js
var require_monetization = __commonJS({
  "node_modules/discord-api-types/payloads/v10/monetization.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SubscriptionStatus = exports.SKUType = exports.SKUFlags = exports.EntitlementType = void 0;
    var EntitlementType2;
    (function(EntitlementType3) {
      EntitlementType3[EntitlementType3["Purchase"] = 1] = "Purchase";
      EntitlementType3[EntitlementType3["PremiumSubscription"] = 2] = "PremiumSubscription";
      EntitlementType3[EntitlementType3["DeveloperGift"] = 3] = "DeveloperGift";
      EntitlementType3[EntitlementType3["TestModePurchase"] = 4] = "TestModePurchase";
      EntitlementType3[EntitlementType3["FreePurchase"] = 5] = "FreePurchase";
      EntitlementType3[EntitlementType3["UserGift"] = 6] = "UserGift";
      EntitlementType3[EntitlementType3["PremiumPurchase"] = 7] = "PremiumPurchase";
      EntitlementType3[EntitlementType3["ApplicationSubscription"] = 8] = "ApplicationSubscription";
    })(EntitlementType2 || (exports.EntitlementType = EntitlementType2 = {}));
    var SKUFlags2;
    (function(SKUFlags3) {
      SKUFlags3[SKUFlags3["None"] = 0] = "None";
      SKUFlags3[SKUFlags3["Available"] = 4] = "Available";
      SKUFlags3[SKUFlags3["GuildSubscription"] = 128] = "GuildSubscription";
      SKUFlags3[SKUFlags3["UserSubscription"] = 256] = "UserSubscription";
    })(SKUFlags2 || (exports.SKUFlags = SKUFlags2 = {}));
    var SKUType2;
    (function(SKUType3) {
      SKUType3[SKUType3["Durable"] = 2] = "Durable";
      SKUType3[SKUType3["Consumable"] = 3] = "Consumable";
      SKUType3[SKUType3["Subscription"] = 5] = "Subscription";
      SKUType3[SKUType3["SubscriptionGroup"] = 6] = "SubscriptionGroup";
    })(SKUType2 || (exports.SKUType = SKUType2 = {}));
    var SubscriptionStatus2;
    (function(SubscriptionStatus3) {
      SubscriptionStatus3[SubscriptionStatus3["Active"] = 0] = "Active";
      SubscriptionStatus3[SubscriptionStatus3["Inactive"] = 1] = "Inactive";
      SubscriptionStatus3[SubscriptionStatus3["Ending"] = 2] = "Ending";
    })(SubscriptionStatus2 || (exports.SubscriptionStatus = SubscriptionStatus2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/oauth2.js
var require_oauth2 = __commonJS({
  "node_modules/discord-api-types/payloads/v10/oauth2.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.OAuth2Scopes = void 0;
    var OAuth2Scopes2;
    (function(OAuth2Scopes3) {
      OAuth2Scopes3["Bot"] = "bot";
      OAuth2Scopes3["Connections"] = "connections";
      OAuth2Scopes3["DMChannelsRead"] = "dm_channels.read";
      OAuth2Scopes3["Email"] = "email";
      OAuth2Scopes3["Identify"] = "identify";
      OAuth2Scopes3["IdentifyPremium"] = "identify.premium";
      OAuth2Scopes3["Guilds"] = "guilds";
      OAuth2Scopes3["GuildsJoin"] = "guilds.join";
      OAuth2Scopes3["GuildsMembersRead"] = "guilds.members.read";
      OAuth2Scopes3["GroupDMJoins"] = "gdm.join";
      OAuth2Scopes3["MessagesRead"] = "messages.read";
      OAuth2Scopes3["RoleConnectionsWrite"] = "role_connections.write";
      OAuth2Scopes3["RPC"] = "rpc";
      OAuth2Scopes3["RPCActivitiesWrite"] = "rpc.activities.write";
      OAuth2Scopes3["RPCVoiceRead"] = "rpc.voice.read";
      OAuth2Scopes3["RPCVoiceWrite"] = "rpc.voice.write";
      OAuth2Scopes3["RPCNotificationsRead"] = "rpc.notifications.read";
      OAuth2Scopes3["WebhookIncoming"] = "webhook.incoming";
      OAuth2Scopes3["Voice"] = "voice";
      OAuth2Scopes3["ApplicationsBuildsUpload"] = "applications.builds.upload";
      OAuth2Scopes3["ApplicationsBuildsRead"] = "applications.builds.read";
      OAuth2Scopes3["ApplicationsStoreUpdate"] = "applications.store.update";
      OAuth2Scopes3["ApplicationsEntitlements"] = "applications.entitlements";
      OAuth2Scopes3["RelationshipsRead"] = "relationships.read";
      OAuth2Scopes3["ActivitiesRead"] = "activities.read";
      OAuth2Scopes3["ActivitiesWrite"] = "activities.write";
      OAuth2Scopes3["ApplicationsCommands"] = "applications.commands";
      OAuth2Scopes3["ApplicationsCommandsUpdate"] = "applications.commands.update";
      OAuth2Scopes3["ApplicationCommandsPermissionsUpdate"] = "applications.commands.permissions.update";
    })(OAuth2Scopes2 || (exports.OAuth2Scopes = OAuth2Scopes2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/permissions.js
var require_permissions2 = __commonJS({
  "node_modules/discord-api-types/payloads/v10/permissions.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.RoleFlags = void 0;
    var RoleFlags2;
    (function(RoleFlags3) {
      RoleFlags3[RoleFlags3["None"] = 0] = "None";
      RoleFlags3[RoleFlags3["InPrompt"] = 1] = "InPrompt";
    })(RoleFlags2 || (exports.RoleFlags = RoleFlags2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/poll.js
var require_poll = __commonJS({
  "node_modules/discord-api-types/payloads/v10/poll.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PollLayoutType = void 0;
    var PollLayoutType2;
    (function(PollLayoutType3) {
      PollLayoutType3[PollLayoutType3["Default"] = 1] = "Default";
    })(PollLayoutType2 || (exports.PollLayoutType = PollLayoutType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/stageInstance.js
var require_stageInstance = __commonJS({
  "node_modules/discord-api-types/payloads/v10/stageInstance.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.StageInstancePrivacyLevel = void 0;
    var StageInstancePrivacyLevel2;
    (function(StageInstancePrivacyLevel3) {
      StageInstancePrivacyLevel3[StageInstancePrivacyLevel3["Public"] = 1] = "Public";
      StageInstancePrivacyLevel3[StageInstancePrivacyLevel3["GuildOnly"] = 2] = "GuildOnly";
    })(StageInstancePrivacyLevel2 || (exports.StageInstancePrivacyLevel = StageInstancePrivacyLevel2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/sticker.js
var require_sticker = __commonJS({
  "node_modules/discord-api-types/payloads/v10/sticker.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.StickerFormatType = exports.StickerType = void 0;
    var StickerType2;
    (function(StickerType3) {
      StickerType3[StickerType3["Standard"] = 1] = "Standard";
      StickerType3[StickerType3["Guild"] = 2] = "Guild";
    })(StickerType2 || (exports.StickerType = StickerType2 = {}));
    var StickerFormatType2;
    (function(StickerFormatType3) {
      StickerFormatType3[StickerFormatType3["PNG"] = 1] = "PNG";
      StickerFormatType3[StickerFormatType3["APNG"] = 2] = "APNG";
      StickerFormatType3[StickerFormatType3["Lottie"] = 3] = "Lottie";
      StickerFormatType3[StickerFormatType3["GIF"] = 4] = "GIF";
    })(StickerFormatType2 || (exports.StickerFormatType = StickerFormatType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/teams.js
var require_teams = __commonJS({
  "node_modules/discord-api-types/payloads/v10/teams.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TeamMemberRole = exports.TeamMemberMembershipState = void 0;
    var TeamMemberMembershipState2;
    (function(TeamMemberMembershipState3) {
      TeamMemberMembershipState3[TeamMemberMembershipState3["Invited"] = 1] = "Invited";
      TeamMemberMembershipState3[TeamMemberMembershipState3["Accepted"] = 2] = "Accepted";
    })(TeamMemberMembershipState2 || (exports.TeamMemberMembershipState = TeamMemberMembershipState2 = {}));
    var TeamMemberRole2;
    (function(TeamMemberRole3) {
      TeamMemberRole3["Admin"] = "admin";
      TeamMemberRole3["Developer"] = "developer";
      TeamMemberRole3["ReadOnly"] = "read_only";
    })(TeamMemberRole2 || (exports.TeamMemberRole = TeamMemberRole2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/user.js
var require_user = __commonJS({
  "node_modules/discord-api-types/payloads/v10/user.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NameplatePalette = exports.ConnectionVisibility = exports.ConnectionService = exports.UserPremiumType = exports.UserFlags = void 0;
    var UserFlags2;
    (function(UserFlags3) {
      UserFlags3[UserFlags3["None"] = 0] = "None";
      UserFlags3[UserFlags3["Staff"] = 1] = "Staff";
      UserFlags3[UserFlags3["Partner"] = 2] = "Partner";
      UserFlags3[UserFlags3["Hypesquad"] = 4] = "Hypesquad";
      UserFlags3[UserFlags3["BugHunterLevel1"] = 8] = "BugHunterLevel1";
      UserFlags3[UserFlags3["MFASMS"] = 16] = "MFASMS";
      UserFlags3[UserFlags3["PremiumPromoDismissed"] = 32] = "PremiumPromoDismissed";
      UserFlags3[UserFlags3["HypeSquadOnlineHouse1"] = 64] = "HypeSquadOnlineHouse1";
      UserFlags3[UserFlags3["HypeSquadOnlineHouse2"] = 128] = "HypeSquadOnlineHouse2";
      UserFlags3[UserFlags3["HypeSquadOnlineHouse3"] = 256] = "HypeSquadOnlineHouse3";
      UserFlags3[UserFlags3["PremiumEarlySupporter"] = 512] = "PremiumEarlySupporter";
      UserFlags3[UserFlags3["TeamPseudoUser"] = 1024] = "TeamPseudoUser";
      UserFlags3[UserFlags3["HasUnreadUrgentMessages"] = 8192] = "HasUnreadUrgentMessages";
      UserFlags3[UserFlags3["BugHunterLevel2"] = 16384] = "BugHunterLevel2";
      UserFlags3[UserFlags3["VerifiedBot"] = 65536] = "VerifiedBot";
      UserFlags3[UserFlags3["VerifiedDeveloper"] = 131072] = "VerifiedDeveloper";
      UserFlags3[UserFlags3["CertifiedModerator"] = 262144] = "CertifiedModerator";
      UserFlags3[UserFlags3["BotHTTPInteractions"] = 524288] = "BotHTTPInteractions";
      UserFlags3[UserFlags3["Spammer"] = 1048576] = "Spammer";
      UserFlags3[UserFlags3["DisablePremium"] = 2097152] = "DisablePremium";
      UserFlags3[UserFlags3["ActiveDeveloper"] = 4194304] = "ActiveDeveloper";
      UserFlags3[UserFlags3["Quarantined"] = 17592186044416] = "Quarantined";
      UserFlags3[UserFlags3["Collaborator"] = 1125899906842624] = "Collaborator";
      UserFlags3[UserFlags3["RestrictedCollaborator"] = 2251799813685248] = "RestrictedCollaborator";
    })(UserFlags2 || (exports.UserFlags = UserFlags2 = {}));
    var UserPremiumType2;
    (function(UserPremiumType3) {
      UserPremiumType3[UserPremiumType3["None"] = 0] = "None";
      UserPremiumType3[UserPremiumType3["NitroClassic"] = 1] = "NitroClassic";
      UserPremiumType3[UserPremiumType3["Nitro"] = 2] = "Nitro";
      UserPremiumType3[UserPremiumType3["NitroBasic"] = 3] = "NitroBasic";
    })(UserPremiumType2 || (exports.UserPremiumType = UserPremiumType2 = {}));
    var ConnectionService2;
    (function(ConnectionService3) {
      ConnectionService3["AmazonMusic"] = "amazon-music";
      ConnectionService3["BattleNet"] = "battlenet";
      ConnectionService3["Bluesky"] = "bluesky";
      ConnectionService3["BungieNet"] = "bungie";
      ConnectionService3["Crunchyroll"] = "crunchyroll";
      ConnectionService3["Domain"] = "domain";
      ConnectionService3["eBay"] = "ebay";
      ConnectionService3["EpicGames"] = "epicgames";
      ConnectionService3["Facebook"] = "facebook";
      ConnectionService3["GitHub"] = "github";
      ConnectionService3["Instagram"] = "instagram";
      ConnectionService3["LeagueOfLegends"] = "leagueoflegends";
      ConnectionService3["Mastodon"] = "mastodon";
      ConnectionService3["PayPal"] = "paypal";
      ConnectionService3["PlayStationNetwork"] = "playstation";
      ConnectionService3["Reddit"] = "reddit";
      ConnectionService3["RiotGames"] = "riotgames";
      ConnectionService3["Roblox"] = "roblox";
      ConnectionService3["Spotify"] = "spotify";
      ConnectionService3["Skype"] = "skype";
      ConnectionService3["Steam"] = "steam";
      ConnectionService3["TikTok"] = "tiktok";
      ConnectionService3["Twitch"] = "twitch";
      ConnectionService3["X"] = "twitter";
      ConnectionService3["Twitter"] = "twitter";
      ConnectionService3["Xbox"] = "xbox";
      ConnectionService3["YouTube"] = "youtube";
    })(ConnectionService2 || (exports.ConnectionService = ConnectionService2 = {}));
    var ConnectionVisibility2;
    (function(ConnectionVisibility3) {
      ConnectionVisibility3[ConnectionVisibility3["None"] = 0] = "None";
      ConnectionVisibility3[ConnectionVisibility3["Everyone"] = 1] = "Everyone";
    })(ConnectionVisibility2 || (exports.ConnectionVisibility = ConnectionVisibility2 = {}));
    var NameplatePalette2;
    (function(NameplatePalette3) {
      NameplatePalette3["Berry"] = "berry";
      NameplatePalette3["BubbleGum"] = "bubble_gum";
      NameplatePalette3["Clover"] = "clover";
      NameplatePalette3["Cobalt"] = "cobalt";
      NameplatePalette3["Crimson"] = "crimson";
      NameplatePalette3["Forest"] = "forest";
      NameplatePalette3["Lemon"] = "lemon";
      NameplatePalette3["Sky"] = "sky";
      NameplatePalette3["Teal"] = "teal";
      NameplatePalette3["Violet"] = "violet";
      NameplatePalette3["White"] = "white";
    })(NameplatePalette2 || (exports.NameplatePalette = NameplatePalette2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/webhook.js
var require_webhook = __commonJS({
  "node_modules/discord-api-types/payloads/v10/webhook.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.WebhookType = exports.ApplicationWebhookEventType = exports.ApplicationWebhookType = void 0;
    var ApplicationWebhookType2;
    (function(ApplicationWebhookType3) {
      ApplicationWebhookType3[ApplicationWebhookType3["Ping"] = 0] = "Ping";
      ApplicationWebhookType3[ApplicationWebhookType3["Event"] = 1] = "Event";
    })(ApplicationWebhookType2 || (exports.ApplicationWebhookType = ApplicationWebhookType2 = {}));
    var ApplicationWebhookEventType2;
    (function(ApplicationWebhookEventType3) {
      ApplicationWebhookEventType3["ApplicationAuthorized"] = "APPLICATION_AUTHORIZED";
      ApplicationWebhookEventType3["ApplicationDeauthorized"] = "APPLICATION_DEAUTHORIZED";
      ApplicationWebhookEventType3["EntitlementCreate"] = "ENTITLEMENT_CREATE";
      ApplicationWebhookEventType3["EntitlementUpdate"] = "ENTITLEMENT_UPDATE";
      ApplicationWebhookEventType3["EntitlementDelete"] = "ENTITLEMENT_DELETE";
      ApplicationWebhookEventType3["QuestUserEnrollment"] = "QUEST_USER_ENROLLMENT";
    })(ApplicationWebhookEventType2 || (exports.ApplicationWebhookEventType = ApplicationWebhookEventType2 = {}));
    var WebhookType2;
    (function(WebhookType3) {
      WebhookType3[WebhookType3["Incoming"] = 1] = "Incoming";
      WebhookType3[WebhookType3["ChannelFollower"] = 2] = "ChannelFollower";
      WebhookType3[WebhookType3["Application"] = 3] = "Application";
    })(WebhookType2 || (exports.WebhookType = WebhookType2 = {}));
  }
});

// node_modules/discord-api-types/payloads/v10/index.js
var require_v102 = __commonJS({
  "node_modules/discord-api-types/payloads/v10/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m3, k2);
      if (!desc || ("get" in desc ? !m3.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: /* @__PURE__ */ __name(function() {
          return m3[k2];
        }, "get") };
      }
      Object.defineProperty(o3, k22, desc);
    }) : (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o3[k22] = m3[k2];
    }));
    var __exportStar = exports && exports.__exportStar || function(m3, exports2) {
      for (var p3 in m3) if (p3 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p3)) __createBinding(exports2, m3, p3);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_common(), exports);
    __exportStar(require_application(), exports);
    __exportStar(require_applicationIdentityProfile(), exports);
    __exportStar(require_auditLog(), exports);
    __exportStar(require_autoModeration(), exports);
    __exportStar(require_channel(), exports);
    __exportStar(require_gateway(), exports);
    __exportStar(require_guild(), exports);
    __exportStar(require_guildScheduledEvent(), exports);
    __exportStar(require_interactions(), exports);
    __exportStar(require_invite(), exports);
    __exportStar(require_message(), exports);
    __exportStar(require_monetization(), exports);
    __exportStar(require_oauth2(), exports);
    __exportStar(require_permissions2(), exports);
    __exportStar(require_poll(), exports);
    __exportStar(require_stageInstance(), exports);
    __exportStar(require_sticker(), exports);
    __exportStar(require_teams(), exports);
    __exportStar(require_user(), exports);
    __exportStar(require_webhook(), exports);
  }
});

// node_modules/discord-api-types/utils/internals.js
var require_internals = __commonJS({
  "node_modules/discord-api-types/utils/internals.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.urlSafeCharacters = void 0;
    var pattern = /^[\d%A-Za-z-_]+$/g;
    exports.urlSafeCharacters = {
      test(input) {
        const result = pattern.test(input);
        pattern.lastIndex = 0;
        return result;
      }
    };
  }
});

// node_modules/discord-api-types/rest/common.js
var require_common2 = __commonJS({
  "node_modules/discord-api-types/rest/common.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Locale = exports.CannotSendMessagesToThisUserErrorCodes = exports.RESTJSONErrorCodes = void 0;
    var RESTJSONErrorCodes2;
    (function(RESTJSONErrorCodes3) {
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["GeneralError"] = 0] = "GeneralError";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownAccount"] = 10001] = "UnknownAccount";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownApplication"] = 10002] = "UnknownApplication";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownChannel"] = 10003] = "UnknownChannel";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownGuild"] = 10004] = "UnknownGuild";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownIntegration"] = 10005] = "UnknownIntegration";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownInvite"] = 10006] = "UnknownInvite";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownMember"] = 10007] = "UnknownMember";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownMessage"] = 10008] = "UnknownMessage";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownPermissionOverwrite"] = 10009] = "UnknownPermissionOverwrite";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownProvider"] = 10010] = "UnknownProvider";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownRole"] = 10011] = "UnknownRole";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownToken"] = 10012] = "UnknownToken";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownUser"] = 10013] = "UnknownUser";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownEmoji"] = 10014] = "UnknownEmoji";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownWebhook"] = 10015] = "UnknownWebhook";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownWebhookService"] = 10016] = "UnknownWebhookService";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownSession"] = 10020] = "UnknownSession";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownAsset"] = 10021] = "UnknownAsset";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownBan"] = 10026] = "UnknownBan";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownSKU"] = 10027] = "UnknownSKU";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownStoreListing"] = 10028] = "UnknownStoreListing";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownEntitlement"] = 10029] = "UnknownEntitlement";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownBuild"] = 10030] = "UnknownBuild";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownLobby"] = 10031] = "UnknownLobby";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownBranch"] = 10032] = "UnknownBranch";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownStoreDirectoryLayout"] = 10033] = "UnknownStoreDirectoryLayout";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownRedistributable"] = 10036] = "UnknownRedistributable";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownGiftCode"] = 10038] = "UnknownGiftCode";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownStream"] = 10049] = "UnknownStream";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownPremiumServerSubscribeCooldown"] = 10050] = "UnknownPremiumServerSubscribeCooldown";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownGuildTemplate"] = 10057] = "UnknownGuildTemplate";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownDiscoverableServerCategory"] = 10059] = "UnknownDiscoverableServerCategory";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownSticker"] = 10060] = "UnknownSticker";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownStickerPack"] = 10061] = "UnknownStickerPack";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownInteraction"] = 10062] = "UnknownInteraction";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownApplicationCommand"] = 10063] = "UnknownApplicationCommand";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownVoiceState"] = 10065] = "UnknownVoiceState";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownApplicationCommandPermissions"] = 10066] = "UnknownApplicationCommandPermissions";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownStageInstance"] = 10067] = "UnknownStageInstance";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownGuildMemberVerificationForm"] = 10068] = "UnknownGuildMemberVerificationForm";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownGuildWelcomeScreen"] = 10069] = "UnknownGuildWelcomeScreen";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownGuildScheduledEvent"] = 10070] = "UnknownGuildScheduledEvent";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownGuildScheduledEventUser"] = 10071] = "UnknownGuildScheduledEventUser";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownTag"] = 10087] = "UnknownTag";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownSound"] = 10097] = "UnknownSound";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownInviteTargetUsersJob"] = 10124] = "UnknownInviteTargetUsersJob";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnknownInviteTargetUsers"] = 10129] = "UnknownInviteTargetUsers";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["BotsCannotUseThisEndpoint"] = 20001] = "BotsCannotUseThisEndpoint";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OnlyBotsCanUseThisEndpoint"] = 20002] = "OnlyBotsCanUseThisEndpoint";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ExplicitContentCannotBeSentToTheDesiredRecipient"] = 20009] = "ExplicitContentCannotBeSentToTheDesiredRecipient";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["NotAuthorizedToPerformThisActionOnThisApplication"] = 20012] = "NotAuthorizedToPerformThisActionOnThisApplication";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ThisActionRequiresAPremiumSubscription"] = 20015] = "ThisActionRequiresAPremiumSubscription";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ActionCannotBePerformedDueToSlowmodeRateLimit"] = 20016] = "ActionCannotBePerformedDueToSlowmodeRateLimit";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TheMazeIsntMeantForYou"] = 20017] = "TheMazeIsntMeantForYou";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OnlyTheOwnerOfThisAccountCanPerformThisAction"] = 20018] = "OnlyTheOwnerOfThisAccountCanPerformThisAction";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["AnnouncementEditLimitExceeded"] = 20022] = "AnnouncementEditLimitExceeded";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UnderMinimumAge"] = 20024] = "UnderMinimumAge";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ChannelWriteRateLimit"] = 20028] = "ChannelWriteRateLimit";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ChannelSendRateLimit"] = 20028] = "ChannelSendRateLimit";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ServerWriteRateLimit"] = 20029] = "ServerWriteRateLimit";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ServerSendRateLimit"] = 20029] = "ServerSendRateLimit";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["StageTopicServerNameServerDescriptionOrChannelNamesContainDisallowedWords"] = 20031] = "StageTopicServerNameServerDescriptionOrChannelNamesContainDisallowedWords";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["GuildPremiumSubscriptionLevelTooLow"] = 20035] = "GuildPremiumSubscriptionLevelTooLow";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfGuildsReached"] = 30001] = "MaximumNumberOfGuildsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfFriendsReached"] = 30002] = "MaximumNumberOfFriendsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfPinsReachedForTheChannel"] = 30003] = "MaximumNumberOfPinsReachedForTheChannel";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfRecipientsReached"] = 30004] = "MaximumNumberOfRecipientsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfGuildRolesReached"] = 30005] = "MaximumNumberOfGuildRolesReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfWebhooksReached"] = 30007] = "MaximumNumberOfWebhooksReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfEmojisReached"] = 30008] = "MaximumNumberOfEmojisReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfReactionsReached"] = 30010] = "MaximumNumberOfReactionsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfGroupDMsReached"] = 30011] = "MaximumNumberOfGroupDMsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfGuildChannelsReached"] = 30013] = "MaximumNumberOfGuildChannelsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfAttachmentsInAMessageReached"] = 30015] = "MaximumNumberOfAttachmentsInAMessageReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfInvitesReached"] = 30016] = "MaximumNumberOfInvitesReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfAnimatedEmojisReached"] = 30018] = "MaximumNumberOfAnimatedEmojisReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfServerMembersReached"] = 30019] = "MaximumNumberOfServerMembersReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfServerCategoriesReached"] = 30030] = "MaximumNumberOfServerCategoriesReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["GuildAlreadyHasTemplate"] = 30031] = "GuildAlreadyHasTemplate";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfApplicationCommandsReached"] = 30032] = "MaximumNumberOfApplicationCommandsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumThreadParticipantsReached"] = 30033] = "MaximumThreadParticipantsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumDailyApplicationCommandCreatesReached"] = 30034] = "MaximumDailyApplicationCommandCreatesReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfNonGuildMemberBansHasBeenExceeded"] = 30035] = "MaximumNumberOfNonGuildMemberBansHasBeenExceeded";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfBanFetchesHasBeenReached"] = 30037] = "MaximumNumberOfBanFetchesHasBeenReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfUncompletedGuildScheduledEventsReached"] = 30038] = "MaximumNumberOfUncompletedGuildScheduledEventsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfStickersReached"] = 30039] = "MaximumNumberOfStickersReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfPruneRequestsHasBeenReached"] = 30040] = "MaximumNumberOfPruneRequestsHasBeenReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfGuildWidgetSettingsUpdatesHasBeenReached"] = 30042] = "MaximumNumberOfGuildWidgetSettingsUpdatesHasBeenReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfSoundboardSoundsReached"] = 30045] = "MaximumNumberOfSoundboardSoundsReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfEditsToMessagesOlderThanOneHourReached"] = 30046] = "MaximumNumberOfEditsToMessagesOlderThanOneHourReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfPinnedThreadsInForumHasBeenReached"] = 30047] = "MaximumNumberOfPinnedThreadsInForumHasBeenReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfTagsInForumHasBeenReached"] = 30048] = "MaximumNumberOfTagsInForumHasBeenReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["BitrateIsTooHighForChannelOfThisType"] = 30052] = "BitrateIsTooHighForChannelOfThisType";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfPremiumEmojisReached"] = 30056] = "MaximumNumberOfPremiumEmojisReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfWebhooksPerGuildReached"] = 30058] = "MaximumNumberOfWebhooksPerGuildReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumNumberOfChannelPermissionOverwritesReached"] = 30060] = "MaximumNumberOfChannelPermissionOverwritesReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TheChannelsForThisGuildAreTooLarge"] = 30061] = "TheChannelsForThisGuildAreTooLarge";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["Unauthorized"] = 40001] = "Unauthorized";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["VerifyYourAccount"] = 40002] = "VerifyYourAccount";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OpeningDirectMessagesTooFast"] = 40003] = "OpeningDirectMessagesTooFast";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["SendMessagesHasBeenTemporarilyDisabled"] = 40004] = "SendMessagesHasBeenTemporarilyDisabled";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["RequestEntityTooLarge"] = 40005] = "RequestEntityTooLarge";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["FeatureTemporarilyDisabledServerSide"] = 40006] = "FeatureTemporarilyDisabledServerSide";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UserBannedFromThisGuild"] = 40007] = "UserBannedFromThisGuild";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OnlyOneChannelCanHaveAParentIdModifiedAtATime"] = 40009] = "OnlyOneChannelCanHaveAParentIdModifiedAtATime";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ConnectionHasBeenRevoked"] = 40012] = "ConnectionHasBeenRevoked";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OnlyConsumableSKUsCanBeConsumed"] = 40018] = "OnlyConsumableSKUsCanBeConsumed";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["YouCanOnlyDeleteSandboxEntitlements"] = 40019] = "YouCanOnlyDeleteSandboxEntitlements";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TargetUserIsNotConnectedToVoice"] = 40032] = "TargetUserIsNotConnectedToVoice";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ThisMessageWasAlreadyCrossposted"] = 40033] = "ThisMessageWasAlreadyCrossposted";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ApplicationCommandWithThatNameAlreadyExists"] = 40041] = "ApplicationCommandWithThatNameAlreadyExists";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ApplicationInteractionFailedToSend"] = 40043] = "ApplicationInteractionFailedToSend";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotSendAMessageInAForumChannel"] = 40058] = "CannotSendAMessageInAForumChannel";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InteractionHasAlreadyBeenAcknowledged"] = 40060] = "InteractionHasAlreadyBeenAcknowledged";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TagNamesMustBeUnique"] = 40061] = "TagNamesMustBeUnique";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ServiceResourceIsBeingRateLimited"] = 40062] = "ServiceResourceIsBeingRateLimited";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ThereAreNoTagsAvailableThatCanBeSetByNonModerators"] = 40066] = "ThereAreNoTagsAvailableThatCanBeSetByNonModerators";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TagRequiredToCreateAForumPostInThisChannel"] = 40067] = "TagRequiredToCreateAForumPostInThisChannel";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["AnEntitlementHasAlreadyBeenGrantedForThisResource"] = 40074] = "AnEntitlementHasAlreadyBeenGrantedForThisResource";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ThisInteractionHasHitTheMaximumNumberOfFollowUpMessages"] = 40094] = "ThisInteractionHasHitTheMaximumNumberOfFollowUpMessages";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CloudflareIsBlockingYourRequest"] = 40333] = "CloudflareIsBlockingYourRequest";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MissingAccess"] = 50001] = "MissingAccess";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidAccountType"] = 50002] = "InvalidAccountType";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotExecuteActionOnDMChannel"] = 50003] = "CannotExecuteActionOnDMChannel";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["GuildWidgetDisabled"] = 50004] = "GuildWidgetDisabled";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotEditMessageAuthoredByAnotherUser"] = 50005] = "CannotEditMessageAuthoredByAnotherUser";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotSendAnEmptyMessage"] = 50006] = "CannotSendAnEmptyMessage";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotSendMessagesToThisUser"] = 50007] = "CannotSendMessagesToThisUser";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotSendMessagesInNonTextChannel"] = 50008] = "CannotSendMessagesInNonTextChannel";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ChannelVerificationLevelTooHighForYouToGainAccess"] = 50009] = "ChannelVerificationLevelTooHighForYouToGainAccess";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OAuth2ApplicationDoesNotHaveBot"] = 50010] = "OAuth2ApplicationDoesNotHaveBot";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OAuth2ApplicationLimitReached"] = 50011] = "OAuth2ApplicationLimitReached";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidOAuth2State"] = 50012] = "InvalidOAuth2State";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MissingPermissions"] = 50013] = "MissingPermissions";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidToken"] = 50014] = "InvalidToken";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["NoteWasTooLong"] = 50015] = "NoteWasTooLong";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ProvidedTooFewOrTooManyMessagesToDelete"] = 50016] = "ProvidedTooFewOrTooManyMessagesToDelete";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidMFALevel"] = 50017] = "InvalidMFALevel";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MessageCanOnlyBePinnedInTheChannelItWasSentIn"] = 50019] = "MessageCanOnlyBePinnedInTheChannelItWasSentIn";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InviteCodeInvalidOrTaken"] = 50020] = "InviteCodeInvalidOrTaken";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotExecuteActionOnSystemMessage"] = 50021] = "CannotExecuteActionOnSystemMessage";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotExecuteActionOnThisChannelType"] = 50024] = "CannotExecuteActionOnThisChannelType";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidOAuth2AccessToken"] = 50025] = "InvalidOAuth2AccessToken";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MissingRequiredOAuth2Scope"] = 50026] = "MissingRequiredOAuth2Scope";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidWebhookToken"] = 50027] = "InvalidWebhookToken";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidRole"] = 50028] = "InvalidRole";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidRecipients"] = 50033] = "InvalidRecipients";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OneOfTheMessagesProvidedWasTooOldForBulkDelete"] = 50034] = "OneOfTheMessagesProvidedWasTooOldForBulkDelete";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidFormBodyOrContentType"] = 50035] = "InvalidFormBodyOrContentType";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InviteAcceptedToGuildWithoutTheBotBeingIn"] = 50036] = "InviteAcceptedToGuildWithoutTheBotBeingIn";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidActivityAction"] = 50039] = "InvalidActivityAction";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidAPIVersion"] = 50041] = "InvalidAPIVersion";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["FileUploadedExceedsMaximumSize"] = 50045] = "FileUploadedExceedsMaximumSize";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidFileUploaded"] = 50046] = "InvalidFileUploaded";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotSelfRedeemThisGift"] = 50054] = "CannotSelfRedeemThisGift";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidGuild"] = 50055] = "InvalidGuild";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidSKU"] = 50057] = "InvalidSKU";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidRequestOrigin"] = 50067] = "InvalidRequestOrigin";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidMessageType"] = 50068] = "InvalidMessageType";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["PaymentSourceRequiredToRedeemGift"] = 50070] = "PaymentSourceRequiredToRedeemGift";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotModifyASystemWebhook"] = 50073] = "CannotModifyASystemWebhook";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotDeleteChannelRequiredForCommunityGuilds"] = 50074] = "CannotDeleteChannelRequiredForCommunityGuilds";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotEditStickersWithinMessage"] = 50080] = "CannotEditStickersWithinMessage";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidStickerSent"] = 50081] = "InvalidStickerSent";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidActionOnArchivedThread"] = 50083] = "InvalidActionOnArchivedThread";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidThreadNotificationSettings"] = 50084] = "InvalidThreadNotificationSettings";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ParameterEarlierThanCreation"] = 50085] = "ParameterEarlierThanCreation";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CommunityServerChannelsMustBeTextChannels"] = 50086] = "CommunityServerChannelsMustBeTextChannels";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TheEntityTypeOfTheEventIsDifferentFromTheEntityYouAreTryingToStartTheEventFor"] = 50091] = "TheEntityTypeOfTheEventIsDifferentFromTheEntityYouAreTryingToStartTheEventFor";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ServerNotAvailableInYourLocation"] = 50095] = "ServerNotAvailableInYourLocation";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ServerNeedsMonetizationEnabledToPerformThisAction"] = 50097] = "ServerNeedsMonetizationEnabledToPerformThisAction";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ServerNeedsMoreBoostsToPerformThisAction"] = 50101] = "ServerNeedsMoreBoostsToPerformThisAction";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["RequestBodyContainsInvalidJSON"] = 50109] = "RequestBodyContainsInvalidJSON";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ProvidedFileIsInvalid"] = 50110] = "ProvidedFileIsInvalid";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ProvidedFileTypeIsInvalid"] = 50123] = "ProvidedFileTypeIsInvalid";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ProvidedFileDurationExceedsMaximumLength"] = 50124] = "ProvidedFileDurationExceedsMaximumLength";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OwnerCannotBePendingMember"] = 50131] = "OwnerCannotBePendingMember";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["OwnershipCannotBeMovedToABotUser"] = 50132] = "OwnershipCannotBeMovedToABotUser";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["FailedToResizeAssetBelowTheMaximumSize"] = 50138] = "FailedToResizeAssetBelowTheMaximumSize";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["FailedToResizeAssetBelowTheMinimumSize"] = 50138] = "FailedToResizeAssetBelowTheMinimumSize";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotMixSubscriptionAndNonSubscriptionRolesForAnEmoji"] = 50144] = "CannotMixSubscriptionAndNonSubscriptionRolesForAnEmoji";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotConvertBetweenPremiumEmojiAndNormalEmoji"] = 50145] = "CannotConvertBetweenPremiumEmojiAndNormalEmoji";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UploadedFileNotFound"] = 50146] = "UploadedFileNotFound";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["SpecifiedEmojiIsInvalid"] = 50151] = "SpecifiedEmojiIsInvalid";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["VoiceMessagesDoNotSupportAdditionalContent"] = 50159] = "VoiceMessagesDoNotSupportAdditionalContent";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["VoiceMessagesMustHaveASingleAudioAttachment"] = 50160] = "VoiceMessagesMustHaveASingleAudioAttachment";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["VoiceMessagesMustHaveSupportingMetadata"] = 50161] = "VoiceMessagesMustHaveSupportingMetadata";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["VoiceMessagesCannotBeEdited"] = 50162] = "VoiceMessagesCannotBeEdited";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotDeleteGuildSubscriptionIntegration"] = 50163] = "CannotDeleteGuildSubscriptionIntegration";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotSendVoiceEffectWhenUserIsServerMutedDeafenedOrSuppressed"] = 50167] = "CannotSendVoiceEffectWhenUserIsServerMutedDeafenedOrSuppressed";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["YouCannotSendVoiceMessagesInThisChannel"] = 50173] = "YouCannotSendVoiceMessagesInThisChannel";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TheUserAccountMustFirstBeVerified"] = 50178] = "TheUserAccountMustFirstBeVerified";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ProvidedFileDoesNotHaveAValidDuration"] = 50192] = "ProvidedFileDoesNotHaveAValidDuration";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotSendMessagesToThisUserDueToHavingNoMutualGuilds"] = 50278] = "CannotSendMessagesToThisUserDueToHavingNoMutualGuilds";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["YouDoNotHavePermissionToSendThisSticker"] = 50600] = "YouDoNotHavePermissionToSendThisSticker";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TwoFactorAuthenticationIsRequired"] = 60003] = "TwoFactorAuthenticationIsRequired";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["NoUsersWithDiscordTagExist"] = 80004] = "NoUsersWithDiscordTagExist";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ReactionWasBlocked"] = 90001] = "ReactionWasBlocked";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UserCannotUseBurstReactions"] = 90002] = "UserCannotUseBurstReactions";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["IndexNotYetAvailable"] = 11e4] = "IndexNotYetAvailable";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ApplicationNotYetAvailable"] = 110001] = "ApplicationNotYetAvailable";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["APIResourceOverloaded"] = 13e4] = "APIResourceOverloaded";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TheStageIsAlreadyOpen"] = 150006] = "TheStageIsAlreadyOpen";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotReplyWithoutPermissionToReadMessageHistory"] = 160002] = "CannotReplyWithoutPermissionToReadMessageHistory";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ThreadAlreadyCreatedForMessage"] = 160004] = "ThreadAlreadyCreatedForMessage";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ThreadLocked"] = 160005] = "ThreadLocked";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumActiveThreads"] = 160006] = "MaximumActiveThreads";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MaximumActiveAnnouncementThreads"] = 160007] = "MaximumActiveAnnouncementThreads";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotReferenceAMessageWithoutPermissionToReadMessageHistory"] = 160009] = "CannotReferenceAMessageWithoutPermissionToReadMessageHistory";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["NSFWChannelMessageReferenceNotAllowed"] = 160010] = "NSFWChannelMessageReferenceNotAllowed";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotForwardMessageWithUnreadableContent"] = 160014] = "CannotForwardMessageWithUnreadableContent";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidJSONForUploadedLottieFile"] = 170001] = "InvalidJSONForUploadedLottieFile";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["UploadedLottiesCannotContainRasterizedImages"] = 170002] = "UploadedLottiesCannotContainRasterizedImages";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["StickerMaximumFramerateExceeded"] = 170003] = "StickerMaximumFramerateExceeded";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["StickerFrameCountExceedsMaximumOf1000Frames"] = 170004] = "StickerFrameCountExceedsMaximumOf1000Frames";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["LottieAnimationMaximumDimensionsExceeded"] = 170005] = "LottieAnimationMaximumDimensionsExceeded";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["StickerFramerateIsTooSmallOrTooLarge"] = 170006] = "StickerFramerateIsTooSmallOrTooLarge";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["StickerAnimationDurationExceedsMaximumOf5Seconds"] = 170007] = "StickerAnimationDurationExceedsMaximumOf5Seconds";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotUpdateAFinishedEvent"] = 18e4] = "CannotUpdateAFinishedEvent";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["FailedToCreateStageNeededForStageEvent"] = 180002] = "FailedToCreateStageNeededForStageEvent";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MessageWasBlockedByAutomaticModeration"] = 2e5] = "MessageWasBlockedByAutomaticModeration";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["TitleWasBlockedByAutomaticModeration"] = 200001] = "TitleWasBlockedByAutomaticModeration";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["WebhooksPostedToForumChannelsMustHaveAThreadNameOrThreadId"] = 220001] = "WebhooksPostedToForumChannelsMustHaveAThreadNameOrThreadId";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["WebhooksPostedToForumChannelsCannotHaveBothAThreadNameAndThreadId"] = 220002] = "WebhooksPostedToForumChannelsCannotHaveBothAThreadNameAndThreadId";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["WebhooksCanOnlyCreateThreadsInForumChannels"] = 220003] = "WebhooksCanOnlyCreateThreadsInForumChannels";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["WebhookServicesCannotBeUsedInForumChannels"] = 220004] = "WebhookServicesCannotBeUsedInForumChannels";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["MessageBlockedByHarmfulLinksFilter"] = 24e4] = "MessageBlockedByHarmfulLinksFilter";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["AccessToJoiningNewServersHasBeenLimitedForTheUser"] = 340015] = "AccessToJoiningNewServersHasBeenLimitedForTheUser";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotEnableOnboardingRequirementsAreNotMet"] = 35e4] = "CannotEnableOnboardingRequirementsAreNotMet";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotUpdateOnboardingWhileBelowRequirements"] = 350001] = "CannotUpdateOnboardingWhileBelowRequirements";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["AccessToFileUploadsHasBeenLimitedForThisGuild"] = 400001] = "AccessToFileUploadsHasBeenLimitedForThisGuild";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["FailedToBanUsers"] = 5e5] = "FailedToBanUsers";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["PollVotingBlocked"] = 52e4] = "PollVotingBlocked";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["PollExpired"] = 520001] = "PollExpired";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidChannelTypeForPollCreation"] = 520002] = "InvalidChannelTypeForPollCreation";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotEditAPollMessage"] = 520003] = "CannotEditAPollMessage";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotUseAnEmojiIncludedWithThePoll"] = 520004] = "CannotUseAnEmojiIncludedWithThePoll";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["CannotExpireANonPollMessage"] = 520006] = "CannotExpireANonPollMessage";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["ProvisionalAccountsPermissionNotGranted"] = 53e4] = "ProvisionalAccountsPermissionNotGranted";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["IdTokenJWTExpired"] = 530001] = "IdTokenJWTExpired";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["IdTokenJWTIssuerMismatch"] = 530002] = "IdTokenJWTIssuerMismatch";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["IdTokenJWTAudienceMismatch"] = 530003] = "IdTokenJWTAudienceMismatch";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["IdTokenJWTIssuedTooLongAgo"] = 530004] = "IdTokenJWTIssuedTooLongAgo";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["FailedToGenerateUniqueUsername"] = 530006] = "FailedToGenerateUniqueUsername";
      RESTJSONErrorCodes3[RESTJSONErrorCodes3["InvalidClientSecret"] = 530007] = "InvalidClientSecret";
    })(RESTJSONErrorCodes2 || (exports.RESTJSONErrorCodes = RESTJSONErrorCodes2 = {}));
    exports.CannotSendMessagesToThisUserErrorCodes = [
      RESTJSONErrorCodes2.CannotSendMessagesToThisUser,
      RESTJSONErrorCodes2.CannotSendMessagesToThisUserDueToHavingNoMutualGuilds
    ];
    var Locale2;
    (function(Locale3) {
      Locale3["Indonesian"] = "id";
      Locale3["EnglishUS"] = "en-US";
      Locale3["EnglishGB"] = "en-GB";
      Locale3["Bulgarian"] = "bg";
      Locale3["ChineseCN"] = "zh-CN";
      Locale3["ChineseTW"] = "zh-TW";
      Locale3["Croatian"] = "hr";
      Locale3["Czech"] = "cs";
      Locale3["Danish"] = "da";
      Locale3["Dutch"] = "nl";
      Locale3["Finnish"] = "fi";
      Locale3["French"] = "fr";
      Locale3["German"] = "de";
      Locale3["Greek"] = "el";
      Locale3["Hindi"] = "hi";
      Locale3["Hungarian"] = "hu";
      Locale3["Italian"] = "it";
      Locale3["Japanese"] = "ja";
      Locale3["Korean"] = "ko";
      Locale3["Lithuanian"] = "lt";
      Locale3["Norwegian"] = "no";
      Locale3["Polish"] = "pl";
      Locale3["PortugueseBR"] = "pt-BR";
      Locale3["Romanian"] = "ro";
      Locale3["Russian"] = "ru";
      Locale3["SpanishES"] = "es-ES";
      Locale3["SpanishLATAM"] = "es-419";
      Locale3["Swedish"] = "sv-SE";
      Locale3["Thai"] = "th";
      Locale3["Turkish"] = "tr";
      Locale3["Ukrainian"] = "uk";
      Locale3["Vietnamese"] = "vi";
    })(Locale2 || (exports.Locale = Locale2 = {}));
  }
});

// node_modules/discord-api-types/rest/v10/channel.js
var require_channel2 = __commonJS({
  "node_modules/discord-api-types/rest/v10/channel.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ReactionType = void 0;
    var ReactionType2;
    (function(ReactionType3) {
      ReactionType3[ReactionType3["Normal"] = 0] = "Normal";
      ReactionType3[ReactionType3["Burst"] = 1] = "Burst";
      ReactionType3[ReactionType3["Super"] = 1] = "Super";
    })(ReactionType2 || (exports.ReactionType = ReactionType2 = {}));
  }
});

// node_modules/discord-api-types/rest/v10/invite.js
var require_invite2 = __commonJS({
  "node_modules/discord-api-types/rest/v10/invite.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.InviteTargetUsersJobStatus = void 0;
    var InviteTargetUsersJobStatus2;
    (function(InviteTargetUsersJobStatus3) {
      InviteTargetUsersJobStatus3[InviteTargetUsersJobStatus3["Unspecified"] = 0] = "Unspecified";
      InviteTargetUsersJobStatus3[InviteTargetUsersJobStatus3["Processing"] = 1] = "Processing";
      InviteTargetUsersJobStatus3[InviteTargetUsersJobStatus3["Completed"] = 2] = "Completed";
      InviteTargetUsersJobStatus3[InviteTargetUsersJobStatus3["Failed"] = 3] = "Failed";
    })(InviteTargetUsersJobStatus2 || (exports.InviteTargetUsersJobStatus = InviteTargetUsersJobStatus2 = {}));
  }
});

// node_modules/discord-api-types/rest/v10/monetization.js
var require_monetization2 = __commonJS({
  "node_modules/discord-api-types/rest/v10/monetization.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EntitlementOwnerType = void 0;
    var EntitlementOwnerType2;
    (function(EntitlementOwnerType3) {
      EntitlementOwnerType3[EntitlementOwnerType3["Guild"] = 1] = "Guild";
      EntitlementOwnerType3[EntitlementOwnerType3["User"] = 2] = "User";
    })(EntitlementOwnerType2 || (exports.EntitlementOwnerType = EntitlementOwnerType2 = {}));
  }
});

// node_modules/discord-api-types/rest/v10/index.js
var require_v103 = __commonJS({
  "node_modules/discord-api-types/rest/v10/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m3, k2);
      if (!desc || ("get" in desc ? !m3.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: /* @__PURE__ */ __name(function() {
          return m3[k2];
        }, "get") };
      }
      Object.defineProperty(o3, k22, desc);
    }) : (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o3[k22] = m3[k2];
    }));
    var __exportStar = exports && exports.__exportStar || function(m3, exports2) {
      for (var p3 in m3) if (p3 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p3)) __createBinding(exports2, m3, p3);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.OAuth2Routes = exports.RouteBases = exports.CDNRoutes = exports.ImageFormat = exports.StickerPackApplicationId = exports.Routes = exports.APIVersion = void 0;
    var internals_1 = require_internals();
    __exportStar(require_common2(), exports);
    __exportStar(require_channel2(), exports);
    __exportStar(require_invite2(), exports);
    __exportStar(require_monetization2(), exports);
    exports.APIVersion = "10";
    exports.Routes = {
      /**
       * Route for:
       * - GET `/applications/{application.id}/role-connections/metadata`
       * - PUT `/applications/{application.id}/role-connections/metadata`
       */
      applicationRoleConnectionMetadata(applicationId) {
        return `/applications/${applicationId}/role-connections/metadata`;
      },
      /**
       * Route for:
       * - GET  `/guilds/{guild.id}/auto-moderation/rules`
       * - POST `/guilds/{guild.id}/auto-moderation/rules`
       */
      guildAutoModerationRules(guildId) {
        return `/guilds/${guildId}/auto-moderation/rules`;
      },
      /**
       * Routes for:
       * - GET    `/guilds/{guild.id}/auto-moderation/rules/{rule.id}`
       * - PATCH  `/guilds/{guild.id}/auto-moderation/rules/{rule.id}`
       * - DELETE `/guilds/{guild.id}/auto-moderation/rules/{rule.id}`
       */
      guildAutoModerationRule(guildId, ruleId) {
        return `/guilds/${guildId}/auto-moderation/rules/${ruleId}`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/audit-logs`
       */
      guildAuditLog(guildId) {
        return `/guilds/${guildId}/audit-logs`;
      },
      /**
       * Route for:
       * - GET    `/channels/{channel.id}`
       * - PATCH  `/channels/{channel.id}`
       * - DELETE `/channels/{channel.id}`
       */
      channel(channelId) {
        return `/channels/${channelId}`;
      },
      /**
       * Route for:
       * - GET  `/channels/{channel.id}/messages`
       * - POST `/channels/{channel.id}/messages`
       */
      channelMessages(channelId) {
        return `/channels/${channelId}/messages`;
      },
      /**
       * Route for:
       * - GET    `/channels/{channel.id}/messages/{message.id}`
       * - PATCH  `/channels/{channel.id}/messages/{message.id}`
       * - DELETE `/channels/{channel.id}/messages/{message.id}`
       */
      channelMessage(channelId, messageId) {
        return `/channels/${channelId}/messages/${messageId}`;
      },
      /**
       * Route for:
       * - POST `/channels/{channel.id}/messages/{message.id}/crosspost`
       */
      channelMessageCrosspost(channelId, messageId) {
        return `/channels/${channelId}/messages/${messageId}/crosspost`;
      },
      /**
       * Route for:
       * - PUT    `/channels/{channel.id}/messages/{message.id}/reactions/{emoji}/@me`
       * - DELETE `/channels/{channel.id}/messages/{message.id}/reactions/{emoji}/@me`
       *
       * **Note**: You need to URL encode the emoji yourself
       */
      channelMessageOwnReaction(channelId, messageId, emoji2) {
        return `/channels/${channelId}/messages/${messageId}/reactions/${emoji2}/@me`;
      },
      /**
       * Route for:
       * - DELETE `/channels/{channel.id}/messages/{message.id}/reactions/{emoji}/{user.id}`
       *
       * **Note**: You need to URL encode the emoji yourself
       */
      channelMessageUserReaction(channelId, messageId, emoji2, userId) {
        return `/channels/${channelId}/messages/${messageId}/reactions/${emoji2}/${userId}`;
      },
      /**
       * Route for:
       * - GET    `/channels/{channel.id}/messages/{message.id}/reactions/{emoji}`
       * - DELETE `/channels/{channel.id}/messages/{message.id}/reactions/{emoji}`
       *
       * **Note**: You need to URL encode the emoji yourself
       */
      channelMessageReaction(channelId, messageId, emoji2) {
        return `/channels/${channelId}/messages/${messageId}/reactions/${emoji2}`;
      },
      /**
       * Route for:
       * - DELETE `/channels/{channel.id}/messages/{message.id}/reactions`
       */
      channelMessageAllReactions(channelId, messageId) {
        return `/channels/${channelId}/messages/${messageId}/reactions`;
      },
      /**
       * Route for:
       * - POST `/channels/{channel.id}/messages/bulk-delete`
       */
      channelBulkDelete(channelId) {
        return `/channels/${channelId}/messages/bulk-delete`;
      },
      /**
       * Route for:
       * - PUT    `/channels/{channel.id}/permissions/{overwrite.id}`
       * - DELETE `/channels/{channel.id}/permissions/{overwrite.id}`
       */
      channelPermission(channelId, overwriteId) {
        return `/channels/${channelId}/permissions/${overwriteId}`;
      },
      /**
       * Route for:
       * - GET `/channels/{channel.id}/permissions/member/{user.id}`
       */
      channelPermissionsMember(channelId, userId) {
        return `/channels/${channelId}/permissions/member/${userId}`;
      },
      /**
       * Route for:
       * - GET `/channels/{channel.id}/permissions/role/{role.id}`
       */
      channelPermissionsRole(channelId, roleId) {
        return `/channels/${channelId}/permissions/role/${roleId}`;
      },
      /**
       * Route for:
       * - GET  `/channels/{channel.id}/invites`
       * - POST `/channels/{channel.id}/invites`
       */
      channelInvites(channelId) {
        return `/channels/${channelId}/invites`;
      },
      /**
       * Route for:
       * - POST `/channels/{channel.id}/followers`
       */
      channelFollowers(channelId) {
        return `/channels/${channelId}/followers`;
      },
      /**
       * Route for:
       * - POST `/channels/{channel.id}/typing`
       */
      channelTyping(channelId) {
        return `/channels/${channelId}/typing`;
      },
      /**
       * Route for:
       * - GET `/channels/{channel.id}/messages/pins`
       */
      channelMessagesPins(channelId) {
        return `/channels/${channelId}/messages/pins`;
      },
      /**
       * Route for:
       * - PUT    `/channels/{channel.id}/messages/pins/{message.id}`
       * - DELETE `/channels/{channel.id}/messages/pins/{message.id}`
       */
      channelMessagesPin(channelId, messageId) {
        return `/channels/${channelId}/messages/pins/${messageId}`;
      },
      /**
       * Route for:
       * - GET `/channels/{channel.id}/pins`
       *
       * @deprecated Use {@link Routes.channelMessagesPins} instead.
       */
      channelPins(channelId) {
        return `/channels/${channelId}/pins`;
      },
      /**
       * Route for:
       * - PUT    `/channels/{channel.id}/pins/{message.id}`
       * - DELETE `/channels/{channel.id}/pins/{message.id}`
       *
       * @deprecated Use {@link Routes.channelMessagesPin} instead.
       */
      channelPin(channelId, messageId) {
        return `/channels/${channelId}/pins/${messageId}`;
      },
      /**
       * Route for:
       * - PUT    `/channels/{channel.id}/recipients/{user.id}`
       * - DELETE `/channels/{channel.id}/recipients/{user.id}`
       */
      channelRecipient(channelId, userId) {
        return `/channels/${channelId}/recipients/${userId}`;
      },
      /**
       * Route for:
       * - PUT `/channels/{channel.id}/voice-status`
       */
      channelVoiceStatus(channelId) {
        return `/channels/${channelId}/voice-status`;
      },
      /**
       * Route for:
       * - GET  `/guilds/{guild.id}/emojis`
       * - POST `/guilds/{guild.id}/emojis`
       */
      guildEmojis(guildId) {
        return `/guilds/${guildId}/emojis`;
      },
      /**
       * Route for:
       * - GET    `/guilds/{guild.id}/emojis/{emoji.id}`
       * - PATCH  `/guilds/{guild.id}/emojis/{emoji.id}`
       * - DELETE `/guilds/{guild.id}/emojis/{emoji.id}`
       */
      guildEmoji(guildId, emojiId) {
        return `/guilds/${guildId}/emojis/${emojiId}`;
      },
      /**
       * Route for:
       * - POST `/guilds`
       *
       * @deprecated {@link https://discord.com/developers/docs/change-log#guild-create-deprecation}
       */
      guilds() {
        return "/guilds";
      },
      /**
       * Route for:
       * - GET    `/guilds/{guild.id}`
       * - PATCH  `/guilds/{guild.id}`
       * - DELETE `/guilds/{guild.id}` (**deprecated**)
       */
      guild(guildId) {
        return `/guilds/${guildId}`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/preview`
       */
      guildPreview(guildId) {
        return `/guilds/${guildId}/preview`;
      },
      /**
       * Route for:
       * - GET   `/guilds/{guild.id}/channels`
       * - POST  `/guilds/{guild.id}/channels`
       * - PATCH `/guilds/{guild.id}/channels`
       */
      guildChannels(guildId) {
        return `/guilds/${guildId}/channels`;
      },
      /**
       * Route for:
       * - GET    `/guilds/{guild.id}/members/{user.id}`
       * - PUT    `/guilds/{guild.id}/members/{user.id}`
       * - PATCH  `/guilds/{guild.id}/members/@me`
       * - PATCH  `/guilds/{guild.id}/members/{user.id}`
       * - DELETE `/guilds/{guild.id}/members/{user.id}`
       */
      guildMember(guildId, userId = "@me") {
        return `/guilds/${guildId}/members/${userId}`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/permissions/member/{user.id}`
       */
      guildPermissionsMember(guildId, userId) {
        return `/guilds/${guildId}/permissions/member/${userId}`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/members`
       */
      guildMembers(guildId) {
        return `/guilds/${guildId}/members`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/members/search`
       */
      guildMembersSearch(guildId) {
        return `/guilds/${guildId}/members/search`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/messages/search`
       */
      guildMessagesSearch(guildId) {
        return `/guilds/${guildId}/messages/search`;
      },
      /**
       * Route for:
       * - PATCH `/guilds/{guild.id}/members/@me/nick`
       *
       * @deprecated Use {@link Routes.guildMember} instead.
       */
      guildCurrentMemberNickname(guildId) {
        return `/guilds/${guildId}/members/@me/nick`;
      },
      /**
       * Route for:
       * - PUT    `/guilds/{guild.id}/members/{user.id}/roles/{role.id}`
       * - DELETE `/guilds/{guild.id}/members/{user.id}/roles/{role.id}`
       */
      guildMemberRole(guildId, memberId, roleId) {
        return `/guilds/${guildId}/members/${memberId}/roles/${roleId}`;
      },
      /**
       * Route for:
       * - POST `/guilds/{guild.id}/mfa`
       *
       * @deprecated
       */
      guildMFA(guildId) {
        return `/guilds/${guildId}/mfa`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/bans`
       */
      guildBans(guildId) {
        return `/guilds/${guildId}/bans`;
      },
      /**
       * Route for:
       * - GET    `/guilds/{guild.id}/bans/{user.id}`
       * - PUT    `/guilds/{guild.id}/bans/{user.id}`
       * - DELETE `/guilds/{guild.id}/bans/{user.id}`
       */
      guildBan(guildId, userId) {
        return `/guilds/${guildId}/bans/${userId}`;
      },
      /**
       * Route for:
       * - GET   `/guilds/{guild.id}/roles`
       * - POST  `/guilds/{guild.id}/roles`
       * - PATCH `/guilds/{guild.id}/roles`
       */
      guildRoles(guildId) {
        return `/guilds/${guildId}/roles`;
      },
      /**
       * Route for:
       * - GET    `/guilds/{guild.id}/roles/{role.id}`
       * - PATCH  `/guilds/{guild.id}/roles/{role.id}`
       * - DELETE `/guilds/{guild.id}/roles/{role.id}`
       */
      guildRole(guildId, roleId) {
        return `/guilds/${guildId}/roles/${roleId}`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/permissions/role/{role.id}`
       */
      guildPermissionsRole(guildId, roleId) {
        return `/guilds/${guildId}/permissions/role/${roleId}`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/roles/member-counts`
       */
      guildRoleMemberCounts(guildId) {
        return `/guilds/${guildId}/roles/member-counts`;
      },
      /**
       * Route for:
       * - GET  `/guilds/{guild.id}/prune`
       * - POST `/guilds/{guild.id}/prune`
       */
      guildPrune(guildId) {
        return `/guilds/${guildId}/prune`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/regions`
       */
      guildVoiceRegions(guildId) {
        return `/guilds/${guildId}/regions`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/invites`
       */
      guildInvites(guildId) {
        return `/guilds/${guildId}/invites`;
      },
      /**
       * Route for:
       * - GET  `/guilds/{guild.id}/integrations`
       */
      guildIntegrations(guildId) {
        return `/guilds/${guildId}/integrations`;
      },
      /**
       * Route for:
       * - DELETE `/guilds/{guild.id}/integrations/{integration.id}`
       */
      guildIntegration(guildId, integrationId) {
        return `/guilds/${guildId}/integrations/${integrationId}`;
      },
      /**
       * Route for:
       * - GET   `/guilds/{guild.id}/widget`
       * - PATCH `/guilds/{guild.id}/widget`
       */
      guildWidgetSettings(guildId) {
        return `/guilds/${guildId}/widget`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/widget.json`
       */
      guildWidgetJSON(guildId) {
        return `/guilds/${guildId}/widget.json`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/vanity-url`
       */
      guildVanityUrl(guildId) {
        return `/guilds/${guildId}/vanity-url`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/widget.png`
       */
      guildWidgetImage(guildId) {
        return `/guilds/${guildId}/widget.png`;
      },
      /**
       * Route for:
       * - GET    `/invites/{invite.code}`
       * - DELETE `/invites/{invite.code}`
       */
      invite(code) {
        return `/invites/${code}`;
      },
      /**
       * Route for:
       * - GET `/invites/{invite.code}/target-users`
       * - PUT `/invites/{invite.code}/target-users`
       */
      inviteTargetUsers(code) {
        return `/invites/${code}/target-users`;
      },
      /**
       * Route for:
       * - GET `/invites/{invite.code}/target-users/job-status`
       */
      inviteTargetUsersJobStatus(code) {
        return `/invites/${code}/target-users/job-status`;
      },
      /**
       * Route for:
       * - GET  `/guilds/templates/{template.code}`
       * - POST `/guilds/templates/{template.code}` (**deprecated**)
       */
      template(code) {
        return `/guilds/templates/${code}`;
      },
      /**
       * Route for:
       * - GET  `/guilds/{guild.id}/templates`
       * - POST `/guilds/{guild.id}/templates`
       */
      guildTemplates(guildId) {
        return `/guilds/${guildId}/templates`;
      },
      /**
       * Route for:
       * - PUT    `/guilds/{guild.id}/templates/{template.code}`
       * - PATCH  `/guilds/{guild.id}/templates/{template.code}`
       * - DELETE `/guilds/{guild.id}/templates/{template.code}`
       */
      guildTemplate(guildId, code) {
        return `/guilds/${guildId}/templates/${code}`;
      },
      /**
       * Route for:
       * - GET `/channels/{channel.id}/polls/{message.id}/answers/{answer_id}`
       */
      pollAnswerVoters(channelId, messageId, answerId) {
        return `/channels/${channelId}/polls/${messageId}/answers/${answerId}`;
      },
      /**
       * Route for:
       * - POST `/channels/{channel.id}/polls/{message.id}/expire`
       */
      expirePoll(channelId, messageId) {
        return `/channels/${channelId}/polls/${messageId}/expire`;
      },
      /**
       * Route for:
       * - POST `/channels/{channel.id}/threads`
       * - POST `/channels/{channel.id}/messages/{message.id}/threads`
       */
      threads(parentId, messageId) {
        const parts = ["", "channels", parentId];
        if (messageId)
          parts.push("messages", messageId);
        parts.push("threads");
        return parts.join("/");
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/threads/active`
       */
      guildActiveThreads(guildId) {
        return `/guilds/${guildId}/threads/active`;
      },
      /**
       * Route for:
       * - GET `/channels/{channel.id}/threads/archived/public`
       * - GET `/channels/{channel.id}/threads/archived/private`
       */
      channelThreads(channelId, archivedStatus) {
        return `/channels/${channelId}/threads/archived/${archivedStatus}`;
      },
      /**
       * Route for:
       * - GET `/channels/{channel.id}/users/@me/threads/archived/private`
       */
      channelJoinedArchivedThreads(channelId) {
        return `/channels/${channelId}/users/@me/threads/archived/private`;
      },
      /**
       * Route for:
       * - GET    `/channels/{thread.id}/thread-members`
       * - GET    `/channels/{thread.id}/thread-members/{user.id}`
       * - PUT    `/channels/{thread.id}/thread-members/@me`
       * - PUT    `/channels/{thread.id}/thread-members/{user.id}`
       * - DELETE `/channels/{thread.id}/thread-members/@me`
       * - DELETE `/channels/{thread.id}/thread-members/{user.id}`
       */
      threadMembers(threadId, userId) {
        const parts = ["", "channels", threadId, "thread-members"];
        if (userId)
          parts.push(userId);
        return parts.join("/");
      },
      /**
       * Route for:
       * - GET   `/users/@me`
       * - GET   `/users/{user.id}`
       * - PATCH `/users/@me`
       *
       * @param userId - The user ID, defaulted to `@me`
       */
      user(userId = "@me") {
        return `/users/${userId}`;
      },
      /**
       * Route for:
       * - GET    `/users/@me/applications/{application.id}/role-connection`
       * - PUT    `/users/@me/applications/{application.id}/role-connection`
       * - DELETE `/users/@me/applications/{application.id}/role-connection`
       */
      userApplicationRoleConnection(applicationId) {
        return `/users/@me/applications/${applicationId}/role-connection`;
      },
      /**
       * Route for:
       * - GET `/users/@me/guilds`
       */
      userGuilds() {
        return `/users/@me/guilds`;
      },
      /**
       * Route for:
       * - GET `/users/@me/guilds/{guild.id}/member`
       */
      userGuildMember(guildId) {
        return `/users/@me/guilds/${guildId}/member`;
      },
      /**
       * Route for:
       * - DELETE `/users/@me/guilds/{guild.id}`
       */
      userGuild(guildId) {
        return `/users/@me/guilds/${guildId}`;
      },
      /**
       * Route for:
       * - POST `/users/@me/channels`
       */
      userChannels() {
        return `/users/@me/channels`;
      },
      /**
       * Route for:
       * - GET `/users/@me/connections`
       */
      userConnections() {
        return `/users/@me/connections`;
      },
      /**
       * Route for:
       * - GET `/voice/regions`
       */
      voiceRegions() {
        return `/voice/regions`;
      },
      /**
       * Route for:
       * - GET  `/channels/{channel.id}/webhooks`
       * - POST `/channels/{channel.id}/webhooks`
       */
      channelWebhooks(channelId) {
        return `/channels/${channelId}/webhooks`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/webhooks`
       */
      guildWebhooks(guildId) {
        return `/guilds/${guildId}/webhooks`;
      },
      /**
       * Route for:
       * - GET    `/webhooks/{webhook.id}`
       * - GET    `/webhooks/{webhook.id}/{webhook.token}`
       * - PATCH  `/webhooks/{webhook.id}`
       * - PATCH  `/webhooks/{webhook.id}/{webhook.token}`
       * - DELETE `/webhooks/{webhook.id}`
       * - DELETE `/webhooks/{webhook.id}/{webhook.token}`
       * - POST   `/webhooks/{webhook.id}/{webhook.token}`
       *
       * - POST   `/webhooks/{application.id}/{interaction.token}`
       */
      webhook(webhookId, webhookToken) {
        const parts = ["", "webhooks", webhookId];
        if (webhookToken)
          parts.push(webhookToken);
        return parts.join("/");
      },
      /**
       * Route for:
       * - GET    `/webhooks/{webhook.id}/{webhook.token}/messages/@original`
       * - GET    `/webhooks/{webhook.id}/{webhook.token}/messages/{message.id}`
       * - PATCH  `/webhooks/{webhook.id}/{webhook.token}/messages/@original`
       * - PATCH  `/webhooks/{webhook.id}/{webhook.token}/messages/{message.id}`
       * - DELETE `/webhooks/{webhook.id}/{webhook.token}/messages/@original`
       * - DELETE `/webhooks/{webhook.id}/{webhook.token}/messages/{message.id}`
       *
       * - PATCH  `/webhooks/{application.id}/{interaction.token}/messages/@original`
       * - PATCH  `/webhooks/{application.id}/{interaction.token}/messages/{message.id}`
       * - DELETE `/webhooks/{application.id}/{interaction.token}/messages/{message.id}`
       */
      webhookMessage(webhookId, webhookToken, messageId = "@original") {
        return `/webhooks/${webhookId}/${webhookToken}/messages/${messageId}`;
      },
      /**
       * Route for:
       * - POST `/webhooks/{webhook.id}/{webhook.token}/github`
       * - POST `/webhooks/{webhook.id}/{webhook.token}/slack`
       */
      webhookPlatform(webhookId, webhookToken, platform) {
        return `/webhooks/${webhookId}/${webhookToken}/${platform}`;
      },
      /**
       * Route for:
       * - GET `/gateway`
       */
      gateway() {
        return `/gateway`;
      },
      /**
       * Route for:
       * - GET `/gateway/bot`
       */
      gatewayBot() {
        return `/gateway/bot`;
      },
      /**
       * Route for:
       * - GET `/oauth2/applications/@me`
       */
      oauth2CurrentApplication() {
        return `/oauth2/applications/@me`;
      },
      /**
       * Route for:
       * - GET `/oauth2/@me`
       */
      oauth2CurrentAuthorization() {
        return `/oauth2/@me`;
      },
      /**
       * Route for:
       * - GET `/oauth2/authorize`
       */
      oauth2Authorization() {
        return `/oauth2/authorize`;
      },
      /**
       * Route for:
       * - POST `/oauth2/token`
       */
      oauth2TokenExchange() {
        return `/oauth2/token`;
      },
      /**
       * Route for:
       * - POST `/oauth2/token/revoke`
       */
      oauth2TokenRevocation() {
        return `/oauth2/token/revoke`;
      },
      /**
       * Route for:
       * - GET  `/applications/{application.id}/commands`
       * - PUT  `/applications/{application.id}/commands`
       * - POST `/applications/{application.id}/commands`
       */
      applicationCommands(applicationId) {
        return `/applications/${applicationId}/commands`;
      },
      /**
       * Route for:
       * - GET    `/applications/{application.id}/commands/{command.id}`
       * - PATCH  `/applications/{application.id}/commands/{command.id}`
       * - DELETE `/applications/{application.id}/commands/{command.id}`
       */
      applicationCommand(applicationId, commandId) {
        return `/applications/${applicationId}/commands/${commandId}`;
      },
      /**
       * Route for:
       * - GET  `/applications/{application.id}/guilds/{guild.id}/commands`
       * - PUT  `/applications/{application.id}/guilds/{guild.id}/commands`
       * - POST `/applications/{application.id}/guilds/{guild.id}/commands`
       */
      applicationGuildCommands(applicationId, guildId) {
        return `/applications/${applicationId}/guilds/${guildId}/commands`;
      },
      /**
       * Route for:
       * - GET    `/applications/{application.id}/guilds/{guild.id}/commands/{command.id}`
       * - PATCH  `/applications/{application.id}/guilds/{guild.id}/commands/{command.id}`
       * - DELETE `/applications/{application.id}/guilds/{guild.id}/commands/{command.id}`
       */
      applicationGuildCommand(applicationId, guildId, commandId) {
        return `/applications/${applicationId}/guilds/${guildId}/commands/${commandId}`;
      },
      /**
       * Route for:
       * - POST `/interactions/{interaction.id}/{interaction.token}/callback`
       */
      interactionCallback(interactionId, interactionToken) {
        return `/interactions/${interactionId}/${interactionToken}/callback`;
      },
      /**
       * Route for:
       * - GET   `/guilds/{guild.id}/member-verification`
       * - PATCH `/guilds/{guild.id}/member-verification`
       *
       * @unstable https://github.com/discord/discord-api-docs/pull/2547
       */
      guildMemberVerification(guildId) {
        return `/guilds/${guildId}/member-verification`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/voice-states/@me`
       * - GET `/guilds/{guild.id}/voice-states/{user.id}`
       * - PATCH `/guilds/{guild.id}/voice-states/@me`
       * - PATCH `/guilds/{guild.id}/voice-states/{user.id}`
       */
      guildVoiceState(guildId, userId = "@me") {
        return `/guilds/${guildId}/voice-states/${userId}`;
      },
      /**
       * Route for:
       * - GET `/applications/{application.id}/guilds/{guild.id}/commands/permissions`
       * - PUT `/applications/{application.id}/guilds/{guild.id}/commands/permissions`
       */
      guildApplicationCommandsPermissions(applicationId, guildId) {
        return `/applications/${applicationId}/guilds/${guildId}/commands/permissions`;
      },
      /**
       * Route for:
       * - GET `/applications/{application.id}/guilds/{guild.id}/commands/{command.id}/permissions`
       * - PUT `/applications/{application.id}/guilds/{guild.id}/commands/{command.id}/permissions`
       */
      applicationCommandPermissions(applicationId, guildId, commandId) {
        return `/applications/${applicationId}/guilds/${guildId}/commands/${commandId}/permissions`;
      },
      /**
       * Route for:
       * - GET   `/guilds/{guild.id}/welcome-screen`
       * - PATCH `/guilds/{guild.id}/welcome-screen`
       */
      guildWelcomeScreen(guildId) {
        return `/guilds/${guildId}/welcome-screen`;
      },
      /**
       * Route for:
       * - POST `/stage-instances`
       */
      stageInstances() {
        return `/stage-instances`;
      },
      /**
       * Route for:
       * - GET `/stage-instances/{channel.id}`
       * - PATCH `/stage-instances/{channel.id}`
       * - DELETE `/stage-instances/{channel.id}`
       */
      stageInstance(channelId) {
        return `/stage-instances/${channelId}`;
      },
      /**
       * Route for:
       * - GET `/stickers/{sticker.id}`
       */
      sticker(stickerId) {
        return `/stickers/${stickerId}`;
      },
      /**
       * Route for:
       * - GET `/sticker-packs`
       */
      stickerPacks() {
        return "/sticker-packs";
      },
      /**
       * Route for:
       * - GET `/sticker-packs/{pack.id}`
       */
      stickerPack(packId) {
        return `/sticker-packs/${packId}`;
      },
      /**
       * Route for:
       * - GET `/sticker-packs`
       *
       * @deprecated Use {@link Routes.stickerPacks} instead.
       */
      nitroStickerPacks() {
        return "/sticker-packs";
      },
      /**
       * Route for:
       * - GET  `/guilds/{guild.id}/stickers`
       * - POST `/guilds/{guild.id}/stickers`
       */
      guildStickers(guildId) {
        return `/guilds/${guildId}/stickers`;
      },
      /**
       * Route for:
       * - GET    `/guilds/{guild.id}/stickers/{sticker.id}`
       * - PATCH  `/guilds/{guild.id}/stickers/{sticker.id}`
       * - DELETE `/guilds/{guild.id}/stickers/{sticker.id}`
       */
      guildSticker(guildId, stickerId) {
        return `/guilds/${guildId}/stickers/${stickerId}`;
      },
      /**
       * Route for:
       * - GET  `/guilds/{guild.id}/scheduled-events`
       * - POST `/guilds/{guild.id}/scheduled-events`
       */
      guildScheduledEvents(guildId) {
        return `/guilds/${guildId}/scheduled-events`;
      },
      /**
       * Route for:
       * - GET  `/guilds/{guild.id}/scheduled-events/{guildScheduledEvent.id}`
       * - PATCH `/guilds/{guild.id}/scheduled-events/{guildScheduledEvent.id}`
       * - DELETE `/guilds/{guild.id}/scheduled-events/{guildScheduledEvent.id}`
       */
      guildScheduledEvent(guildId, guildScheduledEventId) {
        return `/guilds/${guildId}/scheduled-events/${guildScheduledEventId}`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/scheduled-events/{guildScheduledEvent.id}/users`
       */
      guildScheduledEventUsers(guildId, guildScheduledEventId) {
        return `/guilds/${guildId}/scheduled-events/${guildScheduledEventId}/users`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/onboarding`
       * - PUT `/guilds/{guild.id}/onboarding`
       */
      guildOnboarding(guildId) {
        return `/guilds/${guildId}/onboarding`;
      },
      /**
       * Route for:
       * - PUT `/guilds/${guild.id}/incident-actions`
       */
      guildIncidentActions(guildId) {
        return `/guilds/${guildId}/incident-actions`;
      },
      /**
       * Route for:
       * - GET `/applications/@me`
       * - PATCH `/applications/@me`
       */
      currentApplication() {
        return "/applications/@me";
      },
      /**
       * Route for:
       * - GET `/applications/{application.id}/activity-instances/{instance_id}`
       */
      applicationActivityInstance(applicationId, instanceId) {
        return `/applications/${applicationId}/activity-instances/${instanceId}`;
      },
      /**
       * Route for:
       * - GET `/applications/{application.id}/entitlements`
       * - POST `/applications/{application.id}/entitlements`
       */
      entitlements(applicationId) {
        return `/applications/${applicationId}/entitlements`;
      },
      /**
       * Route for:
       * - GET `/applications/{application.id}/entitlements/{entitlement.id}`
       * - DELETE `/applications/{application.id}/entitlements/{entitlement.id}`
       */
      entitlement(applicationId, entitlementId) {
        return `/applications/${applicationId}/entitlements/${entitlementId}`;
      },
      /**
       * Route for:
       * - GET `/applications/{application.id}/skus`
       */
      skus(applicationId) {
        return `/applications/${applicationId}/skus`;
      },
      /**
       * Route for:
       * - POST `/guilds/{guild.id}/bulk-ban`
       */
      guildBulkBan(guildId) {
        return `/guilds/${guildId}/bulk-ban`;
      },
      /**
       * Route for:
       * - POST `/applications/{application.id}/entitlements/{entitlement.id}/consume`
       */
      consumeEntitlement(applicationId, entitlementId) {
        return `/applications/${applicationId}/entitlements/${entitlementId}/consume`;
      },
      /**
       * Route for:
       * - GET `/applications/{application.id}/emojis`
       * - POST `/applications/{application.id}/emojis`
       */
      applicationEmojis(applicationId) {
        return `/applications/${applicationId}/emojis`;
      },
      /**
       * Route for:
       * - GET `/applications/{application.id}/emojis/{emoji.id}`
       * - PATCH `/applications/{application.id}/emojis/{emoji.id}`
       * - DELETE `/applications/{application.id}/emojis/{emoji.id}`
       */
      applicationEmoji(applicationId, emojiId) {
        return `/applications/${applicationId}/emojis/${emojiId}`;
      },
      /**
       * Route for:
       * - GET `/skus/{sku.id}/subscriptions`
       */
      skuSubscriptions(skuId) {
        return `/skus/${skuId}/subscriptions`;
      },
      /**
       * Route for:
       * - GET `/skus/{sku.id}/subscriptions/{subscription.id}`
       */
      skuSubscription(skuId, subscriptionId) {
        return `/skus/${skuId}/subscriptions/${subscriptionId}`;
      },
      /**
       * Route for:
       * - POST `/channels/{channel.id}/send-soundboard-sound`
       */
      sendSoundboardSound(channelId) {
        return `/channels/${channelId}/send-soundboard-sound`;
      },
      /**
       * Route for:
       * - GET `/soundboard-default-sounds`
       */
      soundboardDefaultSounds() {
        return "/soundboard-default-sounds";
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/soundboard-sounds`
       * - POST `/guilds/{guild.id}/soundboard-sounds`
       */
      guildSoundboardSounds(guildId) {
        return `/guilds/${guildId}/soundboard-sounds`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/soundboard-sounds/{sound.id}`
       * - PATCH `/guilds/{guild.id}/soundboard-sounds/{sound.id}`
       * - DELETE `/guilds/{guild.id}/soundboard-sounds/{sound.id}`
       */
      guildSoundboardSound(guildId, soundId) {
        return `/guilds/${guildId}/soundboard-sounds/${soundId}`;
      },
      /**
       * Routes for:
       * - GET `/applications/{application.id}/users/{user.id}/identities/{provider_issued_user_id}/profile`
       * - PATCH `/applications/{application.id}/users/{user.id}/identities/{provider_issued_user_id}/profile`
       */
      applicationUserIdentityProfile(applicationId, userId, providerIssuedUserId) {
        return `/applications/${applicationId}/users/${userId}/identities/${providerIssuedUserId}/profile`;
      },
      /**
       * Route for:
       * - GET `/users/{user.id}/application-identities/{application.id}`
       */
      userApplicationIdentities(userId, applicationId) {
        return `/users/${userId}/application-identities/${applicationId}`;
      },
      /**
       * Route for:
       * - GET `/applications/{application.id}/application-identities/{provider_type}/{provider_issued_user_id}`
       */
      applicationIdentities(applicationId, providerType, providerIssuedUserId) {
        return `/applications/${applicationId}/application-identities/${providerType}/${providerIssuedUserId}`;
      },
      /**
       * Route for:
       * - POST `/users/{user.id}/application-identities/{application.id}/{provider_type}/{provider_issued_user_id}/delete`
       */
      userApplicationIdentityDelete(userId, applicationId, providerType, providerIssuedUserId) {
        return `/users/${userId}/application-identities/${applicationId}/${providerType}/${providerIssuedUserId}/delete`;
      }
    };
    for (const [key, fn] of Object.entries(exports.Routes)) {
      exports.Routes[key] = ((...args) => {
        const escaped = args.map((arg) => {
          if (arg) {
            if (internals_1.urlSafeCharacters.test(String(arg))) {
              return arg;
            }
            return encodeURIComponent(arg);
          }
          return arg;
        });
        return fn.call(null, ...escaped);
      });
    }
    Object.freeze(exports.Routes);
    exports.StickerPackApplicationId = "710982414301790216";
    var ImageFormat2;
    (function(ImageFormat3) {
      ImageFormat3["JPEG"] = "jpeg";
      ImageFormat3["PNG"] = "png";
      ImageFormat3["WebP"] = "webp";
      ImageFormat3["GIF"] = "gif";
      ImageFormat3["Lottie"] = "json";
    })(ImageFormat2 || (exports.ImageFormat = ImageFormat2 = {}));
    exports.CDNRoutes = {
      /**
       * Route for:
       * - GET `/emojis/{emoji.id}.{png|jpeg|webp|gif}`
       *
       * As this route supports GIFs, the hash will begin with `a_` if it is available in GIF format
       *
       * This route supports the extensions: PNG, JPEG, WebP, GIF
       */
      emoji(emojiId, format) {
        return `/emojis/${emojiId}.${format}`;
      },
      /**
       * Route for:
       * - GET `/icons/{guild.id}/{guild.icon}.{png|jpeg|webp|gif}`
       *
       * As this route supports GIFs, the hash will begin with `a_` if it is available in GIF format
       *
       * This route supports the extensions: PNG, JPEG, WebP, GIF
       */
      guildIcon(guildId, guildIcon, format) {
        return `/icons/${guildId}/${guildIcon}.${format}`;
      },
      /**
       * Route for:
       * - GET `/splashes/{guild.id}/{guild.splash}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      guildSplash(guildId, guildSplash, format) {
        return `/splashes/${guildId}/${guildSplash}.${format}`;
      },
      /**
       * Route for:
       * - GET `/discovery-splashes/{guild.id}/{guild.discovery_splash}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      guildDiscoverySplash(guildId, guildDiscoverySplash, format) {
        return `/discovery-splashes/${guildId}/${guildDiscoverySplash}.${format}`;
      },
      /**
       * Route for:
       * - GET `/banners/{guild.id}/{guild.banner}.{png|jpeg|webp|gif}`
       *
       * As this route supports GIFs, the hash will begin with `a_` if it is available in GIF format
       *
       * This route supports the extensions: PNG, JPEG, WebP, GIF
       */
      guildBanner(guildId, guildBanner, format) {
        return `/banners/${guildId}/${guildBanner}.${format}`;
      },
      /**
       * Route for:
       * - GET `/banners/{user.id}/{user.banner}.{png|jpeg|webp|gif}`
       *
       * As this route supports GIFs, the hash will begin with `a_` if it is available in GIF format
       *
       * This route supports the extensions: PNG, JPEG, WebP, GIF
       */
      userBanner(userId, userBanner, format) {
        return `/banners/${userId}/${userBanner}.${format}`;
      },
      /**
       * Route for:
       * - GET `/embed/avatars/{index}.png`
       *
       * The value for `index` parameter depends on whether the user is {@link https://discord.com/developers/docs/change-log#unique-usernames-on-discord | migrated to the new username system}.
       * For users on the new username system, `index` will be `(user.id >> 22) % 6`.
       * For users on the legacy username system, `index` will be `user.discriminator % 5`.
       *
       * This route supports the extension: PNG
       */
      defaultUserAvatar(index) {
        return `/embed/avatars/${index}.png`;
      },
      /**
       * Route for:
       * - GET `/avatars/{user.id}/{user.avatar}.{png|jpeg|webp|gif}`
       *
       * As this route supports GIFs, the hash will begin with `a_` if it is available in GIF format
       *
       * This route supports the extensions: PNG, JPEG, WebP, GIF
       */
      userAvatar(userId, userAvatar, format) {
        return `/avatars/${userId}/${userAvatar}.${format}`;
      },
      /**
       * Route for:
       * - GET `/guilds/{guild.id}/users/{user.id}/avatars/{guild_member.avatar}.{png|jpeg|webp|gif}`
       *
       * As this route supports GIFs, the hash will begin with `a_` if it is available in GIF format
       *
       * This route supports the extensions: PNG, JPEG, WebP, GIF
       */
      guildMemberAvatar(guildId, userId, memberAvatar, format) {
        return `/guilds/${guildId}/users/${userId}/avatars/${memberAvatar}.${format}`;
      },
      /**
       * Route for:
       * - GET `/avatar-decorations/{user.id}/{user.avatar_decoration}.png`
       *
       * This route supports the extension: PNG
       *
       * @deprecated Use {@link CDNRoutes.avatarDecoration} instead.
       */
      userAvatarDecoration(userId, userAvatarDecoration) {
        return `/avatar-decorations/${userId}/${userAvatarDecoration}.png`;
      },
      /**
       * Route for:
       * - GET `/avatar-decoration-presets/{avatar_decoration_data_asset}.png`
       *
       * This route supports the extension: PNG
       */
      avatarDecoration(avatarDecorationDataAsset) {
        return `/avatar-decoration-presets/${avatarDecorationDataAsset}.png`;
      },
      /**
       * Route for:
       * - GET `/app-icons/{application.id}/{application.icon}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      applicationIcon(applicationId, applicationIcon, format) {
        return `/app-icons/${applicationId}/${applicationIcon}.${format}`;
      },
      /**
       * Route for:
       * - GET `/app-icons/{application.id}/{application.cover_image}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      applicationCover(applicationId, applicationCoverImage, format) {
        return `/app-icons/${applicationId}/${applicationCoverImage}.${format}`;
      },
      /**
       * Route for:
       * - GET `/app-assets/{application.id}/{application.asset_id}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      applicationAsset(applicationId, applicationAssetId, format) {
        return `/app-assets/${applicationId}/${applicationAssetId}.${format}`;
      },
      /**
       * Route for:
       * - GET `/app-assets/{application.id}/achievements/{achievement.id}/icons/{achievement.icon}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      achievementIcon(applicationId, achievementId, achievementIconHash, format) {
        return `/app-assets/${applicationId}/achievements/${achievementId}/icons/${achievementIconHash}.${format}`;
      },
      /**
       * Route for:
       * - GET `/app-assets/710982414301790216/store/{sticker_pack.banner.asset_id}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      stickerPackBanner(stickerPackBannerAssetId, format) {
        return `/app-assets/${exports.StickerPackApplicationId}/store/${stickerPackBannerAssetId}.${format}`;
      },
      /**
       * Route for:
       * - GET `/app-assets/${application.id}/store/${asset.id}.{png|jpeg|webp}}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      storePageAsset(applicationId, assetId, format = ImageFormat2.PNG) {
        return `/app-assets/${applicationId}/store/${assetId}.${format}`;
      },
      /**
       * Route for:
       * - GET `/team-icons/{team.id}/{team.icon}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      teamIcon(teamId, teamIcon, format) {
        return `/team-icons/${teamId}/${teamIcon}.${format}`;
      },
      /**
       * Route for:
       * - GET `/stickers/{sticker.id}.{png|json|gif}`
       *
       * This route supports the extensions: PNG, Lottie, GIF
       *
       * @remarks
       * Sticker GIFs do not use the CDN base URL, and can be accessed at {@link RouteBases.media}
       * (`https://media.discordapp.net/stickers/{sticker.id}.gif`)
       * @see {@link https://docs.discord.com/developers/reference#image-formatting-cdn-endpoints}
       */
      sticker(stickerId, format) {
        return `/stickers/${stickerId}.${format}`;
      },
      /**
       * Route for:
       * - GET `/role-icons/{role.id}/{role.icon}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      roleIcon(roleId, roleIcon, format) {
        return `/role-icons/${roleId}/${roleIcon}.${format}`;
      },
      /**
       * Route for:
       * - GET `/guild-events/{guild_scheduled_event.id}/{guild_scheduled_event.image}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      guildScheduledEventCover(guildScheduledEventId, guildScheduledEventCoverImage, format) {
        return `/guild-events/${guildScheduledEventId}/${guildScheduledEventCoverImage}.${format}`;
      },
      /**
       * Route for:
       * - GET `/guilds/${guild.id}/users/${user.id}/banners/${guild_member.banner}.{png|jpeg|webp|gif}`
       *
       * This route supports the extensions: PNG, JPEG, WebP, GIF
       */
      guildMemberBanner(guildId, userId, guildMemberBanner, format) {
        return `/guilds/${guildId}/users/${userId}/banners/${guildMemberBanner}.${format}`;
      },
      /**
       * Route for:
       * - GET `/soundboard-sounds/${sound.id}`
       */
      soundboardSound(soundId) {
        return `/soundboard-sounds/${soundId}`;
      },
      /**
       * Route for:
       * - GET `/guild-tag-badges/{guild.id}/{badge}.{png|jpeg|webp}`
       *
       * This route supports the extensions: PNG, JPEG, WebP
       */
      guildTagBadge(guildId, guildTagBadge, format) {
        return `/guild-tag-badges/${guildId}/${guildTagBadge}.${format}`;
      }
    };
    for (const [key, fn] of Object.entries(exports.CDNRoutes)) {
      exports.CDNRoutes[key] = ((...args) => {
        const escaped = args.map((arg) => {
          if (arg) {
            if (internals_1.urlSafeCharacters.test(String(arg))) {
              return arg;
            }
            return encodeURIComponent(arg);
          }
          return arg;
        });
        return fn.call(null, ...escaped);
      });
    }
    Object.freeze(exports.CDNRoutes);
    exports.RouteBases = {
      api: `https://discord.com/api/v${exports.APIVersion}`,
      cdn: "https://cdn.discordapp.com",
      media: "https://media.discordapp.net",
      invite: "https://discord.gg",
      template: "https://discord.new",
      gift: "https://discord.gift",
      scheduledEvent: "https://discord.com/events"
    };
    Object.freeze(exports.RouteBases);
    exports.OAuth2Routes = {
      authorizationURL: `${exports.RouteBases.api}${exports.Routes.oauth2Authorization()}`,
      tokenURL: `${exports.RouteBases.api}${exports.Routes.oauth2TokenExchange()}`,
      /**
       * @see {@link https://tools.ietf.org/html/rfc7009}
       */
      tokenRevocationURL: `${exports.RouteBases.api}${exports.Routes.oauth2TokenRevocation()}`,
      /**
       * @see {@link https://www.rfc-editor.org/rfc/rfc8414}
       */
      authorizationServerMetadataURL: "https://discord.com/.well-known/oauth-authorization-server",
      /**
       * @see {@link https://openid.net/specs/openid-connect-discovery-1_0.html}
       */
      openIDConfigurationURL: "https://discord.com/.well-known/openid-configuration"
    };
    Object.freeze(exports.OAuth2Routes);
  }
});

// node_modules/discord-api-types/rpc/common.js
var require_common3 = __commonJS({
  "node_modules/discord-api-types/rpc/common.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.RPCCloseEventCodes = exports.RPCErrorCodes = exports.RelationshipType = exports.VoiceConnectionStates = exports.RPCVoiceShortcutKeyComboKeyType = exports.RPCVoiceSettingsModeType = exports.RPCDeviceType = void 0;
    var RPCDeviceType2;
    (function(RPCDeviceType3) {
      RPCDeviceType3["AudioInput"] = "audioinput";
      RPCDeviceType3["AudioOutput"] = "audiooutput";
      RPCDeviceType3["VideoInput"] = "videoinput";
    })(RPCDeviceType2 || (exports.RPCDeviceType = RPCDeviceType2 = {}));
    var RPCVoiceSettingsModeType2;
    (function(RPCVoiceSettingsModeType3) {
      RPCVoiceSettingsModeType3["PushToTalk"] = "PUSH_TO_TALK";
      RPCVoiceSettingsModeType3["VoiceActivity"] = "VOICE_ACTIVITY";
    })(RPCVoiceSettingsModeType2 || (exports.RPCVoiceSettingsModeType = RPCVoiceSettingsModeType2 = {}));
    var RPCVoiceShortcutKeyComboKeyType2;
    (function(RPCVoiceShortcutKeyComboKeyType3) {
      RPCVoiceShortcutKeyComboKeyType3[RPCVoiceShortcutKeyComboKeyType3["KeyboardKey"] = 0] = "KeyboardKey";
      RPCVoiceShortcutKeyComboKeyType3[RPCVoiceShortcutKeyComboKeyType3["MouseButton"] = 1] = "MouseButton";
      RPCVoiceShortcutKeyComboKeyType3[RPCVoiceShortcutKeyComboKeyType3["KeyboardModifierKey"] = 2] = "KeyboardModifierKey";
      RPCVoiceShortcutKeyComboKeyType3[RPCVoiceShortcutKeyComboKeyType3["GamepadButton"] = 3] = "GamepadButton";
    })(RPCVoiceShortcutKeyComboKeyType2 || (exports.RPCVoiceShortcutKeyComboKeyType = RPCVoiceShortcutKeyComboKeyType2 = {}));
    var VoiceConnectionStates2;
    (function(VoiceConnectionStates3) {
      VoiceConnectionStates3["Disconnected"] = "DISCONNECTED";
      VoiceConnectionStates3["AwaitingEndpoint"] = "AWAITING_ENDPOINT";
      VoiceConnectionStates3["Authenticating"] = "AUTHENTICATING";
      VoiceConnectionStates3["Connecting"] = "CONNECTING";
      VoiceConnectionStates3["Connected"] = "CONNECTED";
      VoiceConnectionStates3["VoiceDisconnected"] = "VOICE_DISCONNECTED";
      VoiceConnectionStates3["VoiceConnecting"] = "VOICE_CONNECTING";
      VoiceConnectionStates3["VoiceConnected"] = "VOICE_CONNECTED";
      VoiceConnectionStates3["NoRoute"] = "NO_ROUTE";
      VoiceConnectionStates3["IceChecking"] = "ICE_CHECKING";
    })(VoiceConnectionStates2 || (exports.VoiceConnectionStates = VoiceConnectionStates2 = {}));
    var RelationshipType2;
    (function(RelationshipType3) {
      RelationshipType3[RelationshipType3["None"] = 0] = "None";
      RelationshipType3[RelationshipType3["Friend"] = 1] = "Friend";
      RelationshipType3[RelationshipType3["Blocked"] = 2] = "Blocked";
      RelationshipType3[RelationshipType3["PendingIncoming"] = 3] = "PendingIncoming";
      RelationshipType3[RelationshipType3["PendingOutgoing"] = 4] = "PendingOutgoing";
      RelationshipType3[RelationshipType3["Implicit"] = 5] = "Implicit";
    })(RelationshipType2 || (exports.RelationshipType = RelationshipType2 = {}));
    var RPCErrorCodes2;
    (function(RPCErrorCodes3) {
      RPCErrorCodes3[RPCErrorCodes3["UnknownError"] = 1e3] = "UnknownError";
      RPCErrorCodes3[RPCErrorCodes3["ServiceUnavailable"] = 1001] = "ServiceUnavailable";
      RPCErrorCodes3[RPCErrorCodes3["TransactionAborted"] = 1002] = "TransactionAborted";
      RPCErrorCodes3[RPCErrorCodes3["InvalidPayload"] = 4e3] = "InvalidPayload";
      RPCErrorCodes3[RPCErrorCodes3["InvalidCommand"] = 4002] = "InvalidCommand";
      RPCErrorCodes3[RPCErrorCodes3["InvalidGuild"] = 4003] = "InvalidGuild";
      RPCErrorCodes3[RPCErrorCodes3["InvalidEvent"] = 4004] = "InvalidEvent";
      RPCErrorCodes3[RPCErrorCodes3["InvalidChannel"] = 4005] = "InvalidChannel";
      RPCErrorCodes3[RPCErrorCodes3["InvalidPermissions"] = 4006] = "InvalidPermissions";
      RPCErrorCodes3[RPCErrorCodes3["InvalidClientId"] = 4007] = "InvalidClientId";
      RPCErrorCodes3[RPCErrorCodes3["InvalidOrigin"] = 4008] = "InvalidOrigin";
      RPCErrorCodes3[RPCErrorCodes3["InvalidToken"] = 4009] = "InvalidToken";
      RPCErrorCodes3[RPCErrorCodes3["InvalidUser"] = 4010] = "InvalidUser";
      RPCErrorCodes3[RPCErrorCodes3["InvalidInvite"] = 4011] = "InvalidInvite";
      RPCErrorCodes3[RPCErrorCodes3["InvalidActivityJoinRequest"] = 4012] = "InvalidActivityJoinRequest";
      RPCErrorCodes3[RPCErrorCodes3["InvalidEntitlement"] = 4013] = "InvalidEntitlement";
      RPCErrorCodes3[RPCErrorCodes3["InvalidGiftCode"] = 4014] = "InvalidGiftCode";
      RPCErrorCodes3[RPCErrorCodes3["OAuth2Error"] = 5e3] = "OAuth2Error";
      RPCErrorCodes3[RPCErrorCodes3["SelectChannelTimedOut"] = 5001] = "SelectChannelTimedOut";
      RPCErrorCodes3[RPCErrorCodes3["GetGuildTimedOut"] = 5002] = "GetGuildTimedOut";
      RPCErrorCodes3[RPCErrorCodes3["SelectVoiceForceRequired"] = 5003] = "SelectVoiceForceRequired";
      RPCErrorCodes3[RPCErrorCodes3["CaptureShortcutAlreadyListening"] = 5004] = "CaptureShortcutAlreadyListening";
      RPCErrorCodes3[RPCErrorCodes3["InvalidActivitySecret"] = 5005] = "InvalidActivitySecret";
      RPCErrorCodes3[RPCErrorCodes3["NoEligibleActivity"] = 5006] = "NoEligibleActivity";
      RPCErrorCodes3[RPCErrorCodes3["PurchaseCanceled"] = 5007] = "PurchaseCanceled";
      RPCErrorCodes3[RPCErrorCodes3["PurchaseError"] = 5008] = "PurchaseError";
      RPCErrorCodes3[RPCErrorCodes3["UnauthorizedForAchievement"] = 5009] = "UnauthorizedForAchievement";
      RPCErrorCodes3[RPCErrorCodes3["RateLimited"] = 5010] = "RateLimited";
    })(RPCErrorCodes2 || (exports.RPCErrorCodes = RPCErrorCodes2 = {}));
    var RPCCloseEventCodes2;
    (function(RPCCloseEventCodes3) {
      RPCCloseEventCodes3[RPCCloseEventCodes3["CloseNormal"] = 1e3] = "CloseNormal";
      RPCCloseEventCodes3[RPCCloseEventCodes3["CloseUnsupported"] = 1003] = "CloseUnsupported";
      RPCCloseEventCodes3[RPCCloseEventCodes3["CloseAbnormal"] = 1006] = "CloseAbnormal";
      RPCCloseEventCodes3[RPCCloseEventCodes3["InvalidClientId"] = 4e3] = "InvalidClientId";
      RPCCloseEventCodes3[RPCCloseEventCodes3["InvalidOrigin"] = 4001] = "InvalidOrigin";
      RPCCloseEventCodes3[RPCCloseEventCodes3["RateLimited"] = 4002] = "RateLimited";
      RPCCloseEventCodes3[RPCCloseEventCodes3["TokenRevoked"] = 4003] = "TokenRevoked";
      RPCCloseEventCodes3[RPCCloseEventCodes3["InvalidVersion"] = 4004] = "InvalidVersion";
      RPCCloseEventCodes3[RPCCloseEventCodes3["InvalidEncoding"] = 4005] = "InvalidEncoding";
    })(RPCCloseEventCodes2 || (exports.RPCCloseEventCodes = RPCCloseEventCodes2 = {}));
  }
});

// node_modules/discord-api-types/rpc/v10.js
var require_v104 = __commonJS({
  "node_modules/discord-api-types/rpc/v10.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m3, k2);
      if (!desc || ("get" in desc ? !m3.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: /* @__PURE__ */ __name(function() {
          return m3[k2];
        }, "get") };
      }
      Object.defineProperty(o3, k22, desc);
    }) : (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o3[k22] = m3[k2];
    }));
    var __exportStar = exports && exports.__exportStar || function(m3, exports2) {
      for (var p3 in m3) if (p3 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p3)) __createBinding(exports2, m3, p3);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.RPCEvents = exports.RPCCommands = exports.RPCVersion = void 0;
    __exportStar(require_common3(), exports);
    exports.RPCVersion = "1";
    var RPCCommands2;
    (function(RPCCommands3) {
      RPCCommands3["AcceptActivityInvite"] = "ACCEPT_ACTIVITY_INVITE";
      RPCCommands3["ActivityInviteUser"] = "ACTIVITY_INVITE_USER";
      RPCCommands3["Authenticate"] = "AUTHENTICATE";
      RPCCommands3["Authorize"] = "AUTHORIZE";
      RPCCommands3["BraintreePopupBridgeCallback"] = "BRAINTREE_POPUP_BRIDGE_CALLBACK";
      RPCCommands3["BrowserHandoff"] = "BROWSER_HANDOFF";
      RPCCommands3["CloseActivityJoinRequest"] = "CLOSE_ACTIVITY_JOIN_REQUEST";
      RPCCommands3["ConnectionsCallback"] = "CONNECTIONS_CALLBACK";
      RPCCommands3["CreateChannelInvite"] = "CREATE_CHANNEL_INVITE";
      RPCCommands3["DeepLink"] = "DEEP_LINK";
      RPCCommands3["Dispatch"] = "DISPATCH";
      RPCCommands3["GetApplicationTicket"] = "GET_APPLICATION_TICKET";
      RPCCommands3["GetChannel"] = "GET_CHANNEL";
      RPCCommands3["GetChannels"] = "GET_CHANNELS";
      RPCCommands3["GetEntitlementTicket"] = "GET_ENTITLEMENT_TICKET";
      RPCCommands3["GetEntitlements"] = "GET_ENTITLEMENTS";
      RPCCommands3["GetGuild"] = "GET_GUILD";
      RPCCommands3["GetGuilds"] = "GET_GUILDS";
      RPCCommands3["GetImage"] = "GET_IMAGE";
      RPCCommands3["GetNetworkingConfig"] = "GET_NETWORKING_CONFIG";
      RPCCommands3["GetRelationships"] = "GET_RELATIONSHIPS";
      RPCCommands3["GetSelectedVoiceChannel"] = "GET_SELECTED_VOICE_CHANNEL";
      RPCCommands3["GetSkus"] = "GET_SKUS";
      RPCCommands3["GetUser"] = "GET_USER";
      RPCCommands3["GetVoiceSettings"] = "GET_VOICE_SETTINGS";
      RPCCommands3["GiftCodeBrowser"] = "GIFT_CODE_BROWSER";
      RPCCommands3["GuildTemplateBrowser"] = "GUILD_TEMPLATE_BROWSER";
      RPCCommands3["InviteBrowser"] = "INVITE_BROWSER";
      RPCCommands3["NetworkingCreateToken"] = "NETWORKING_CREATE_TOKEN";
      RPCCommands3["NetworkingPeerMetrics"] = "NETWORKING_PEER_METRICS";
      RPCCommands3["NetworkingSystemMetrics"] = "NETWORKING_SYSTEM_METRICS";
      RPCCommands3["OpenOverlayActivityInvite"] = "OPEN_OVERLAY_ACTIVITY_INVITE";
      RPCCommands3["OpenOverlayGuildInvite"] = "OPEN_OVERLAY_GUILD_INVITE";
      RPCCommands3["OpenOverlayVoiceSettings"] = "OPEN_OVERLAY_VOICE_SETTINGS";
      RPCCommands3["Overlay"] = "OVERLAY";
      RPCCommands3["SelectTextChannel"] = "SELECT_TEXT_CHANNEL";
      RPCCommands3["SelectVoiceChannel"] = "SELECT_VOICE_CHANNEL";
      RPCCommands3["SendActivityJoinInvite"] = "SEND_ACTIVITY_JOIN_INVITE";
      RPCCommands3["SetActivity"] = "SET_ACTIVITY";
      RPCCommands3["SetCertifiedDevices"] = "SET_CERTIFIED_DEVICES";
      RPCCommands3["SetOverlayLocked"] = "SET_OVERLAY_LOCKED";
      RPCCommands3["SetUserVoiceSettings"] = "SET_USER_VOICE_SETTINGS";
      RPCCommands3["SetUserVoiceSettings2"] = "SET_USER_VOICE_SETTINGS_2";
      RPCCommands3["SetVoiceSettings"] = "SET_VOICE_SETTINGS";
      RPCCommands3["SetVoiceSettings2"] = "SET_VOICE_SETTINGS_2";
      RPCCommands3["StartPurchase"] = "START_PURCHASE";
      RPCCommands3["Subscribe"] = "SUBSCRIBE";
      RPCCommands3["Unsubscribe"] = "UNSUBSCRIBE";
      RPCCommands3["ValidateApplication"] = "VALIDATE_APPLICATION";
    })(RPCCommands2 || (exports.RPCCommands = RPCCommands2 = {}));
    var RPCEvents2;
    (function(RPCEvents3) {
      RPCEvents3["ActivityInvite"] = "ACTIVITY_INVITE";
      RPCEvents3["ActivityJoin"] = "ACTIVITY_JOIN";
      RPCEvents3["ActivityJoinRequest"] = "ACTIVITY_JOIN_REQUEST";
      RPCEvents3["ActivitySpectate"] = "ACTIVITY_SPECTATE";
      RPCEvents3["ChannelCreate"] = "CHANNEL_CREATE";
      RPCEvents3["CurrentUserUpdate"] = "CURRENT_USER_UPDATE";
      RPCEvents3["EntitlementCreate"] = "ENTITLEMENT_CREATE";
      RPCEvents3["EntitlementDelete"] = "ENTITLEMENT_DELETE";
      RPCEvents3["Error"] = "ERROR";
      RPCEvents3["GameJoin"] = "GAME_JOIN";
      RPCEvents3["GameSpectate"] = "GAME_SPECTATE";
      RPCEvents3["GuildCreate"] = "GUILD_CREATE";
      RPCEvents3["GuildStatus"] = "GUILD_STATUS";
      RPCEvents3["MessageCreate"] = "MESSAGE_CREATE";
      RPCEvents3["MessageDelete"] = "MESSAGE_DELETE";
      RPCEvents3["MessageUpdate"] = "MESSAGE_UPDATE";
      RPCEvents3["NotificationCreate"] = "NOTIFICATION_CREATE";
      RPCEvents3["Overlay"] = "OVERLAY";
      RPCEvents3["OverlayUpdate"] = "OVERLAY_UPDATE";
      RPCEvents3["Ready"] = "READY";
      RPCEvents3["RelationshipUpdate"] = "RELATIONSHIP_UPDATE";
      RPCEvents3["SpeakingStart"] = "SPEAKING_START";
      RPCEvents3["SpeakingStop"] = "SPEAKING_STOP";
      RPCEvents3["VoiceChannelSelect"] = "VOICE_CHANNEL_SELECT";
      RPCEvents3["VoiceConnectionStatus"] = "VOICE_CONNECTION_STATUS";
      RPCEvents3["VoiceSettingsUpdate"] = "VOICE_SETTINGS_UPDATE";
      RPCEvents3["VoiceSettingsUpdate2"] = "VOICE_SETTINGS_UPDATE_2";
      RPCEvents3["VoiceStateCreate"] = "VOICE_STATE_CREATE";
      RPCEvents3["VoiceStateDelete"] = "VOICE_STATE_DELETE";
      RPCEvents3["VoiceStateUpdate"] = "VOICE_STATE_UPDATE";
    })(RPCEvents2 || (exports.RPCEvents = RPCEvents2 = {}));
  }
});

// node_modules/discord-api-types/utils/v10.js
var require_v105 = __commonJS({
  "node_modules/discord-api-types/utils/v10.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isDMInteraction = isDMInteraction;
    exports.isGuildInteraction = isGuildInteraction;
    exports.isApplicationCommandDMInteraction = isApplicationCommandDMInteraction;
    exports.isApplicationCommandGuildInteraction = isApplicationCommandGuildInteraction;
    exports.isMessageComponentDMInteraction = isMessageComponentDMInteraction;
    exports.isMessageComponentGuildInteraction = isMessageComponentGuildInteraction;
    exports.isLinkButton = isLinkButton;
    exports.isInteractionButton = isInteractionButton;
    exports.isModalSubmitInteraction = isModalSubmitInteraction;
    exports.isMessageComponentInteraction = isMessageComponentInteraction;
    exports.isMessageComponentButtonInteraction = isMessageComponentButtonInteraction;
    exports.isMessageComponentSelectMenuInteraction = isMessageComponentSelectMenuInteraction;
    exports.isChatInputApplicationCommandInteraction = isChatInputApplicationCommandInteraction;
    exports.isContextMenuApplicationCommandInteraction = isContextMenuApplicationCommandInteraction;
    var index_1 = require_v102();
    function isDMInteraction(interaction) {
      return Reflect.has(interaction, "user");
    }
    __name(isDMInteraction, "isDMInteraction");
    function isGuildInteraction(interaction) {
      return Reflect.has(interaction, "guild_id");
    }
    __name(isGuildInteraction, "isGuildInteraction");
    function isApplicationCommandDMInteraction(interaction) {
      return isDMInteraction(interaction);
    }
    __name(isApplicationCommandDMInteraction, "isApplicationCommandDMInteraction");
    function isApplicationCommandGuildInteraction(interaction) {
      return isGuildInteraction(interaction);
    }
    __name(isApplicationCommandGuildInteraction, "isApplicationCommandGuildInteraction");
    function isMessageComponentDMInteraction(interaction) {
      return isDMInteraction(interaction);
    }
    __name(isMessageComponentDMInteraction, "isMessageComponentDMInteraction");
    function isMessageComponentGuildInteraction(interaction) {
      return isGuildInteraction(interaction);
    }
    __name(isMessageComponentGuildInteraction, "isMessageComponentGuildInteraction");
    function isLinkButton(component) {
      return component.style === index_1.ButtonStyle.Link;
    }
    __name(isLinkButton, "isLinkButton");
    function isInteractionButton(component) {
      return ![index_1.ButtonStyle.Link, index_1.ButtonStyle.Premium].includes(component.style);
    }
    __name(isInteractionButton, "isInteractionButton");
    function isModalSubmitInteraction(interaction) {
      return interaction.type === index_1.InteractionType.ModalSubmit;
    }
    __name(isModalSubmitInteraction, "isModalSubmitInteraction");
    function isMessageComponentInteraction(interaction) {
      return interaction.type === index_1.InteractionType.MessageComponent;
    }
    __name(isMessageComponentInteraction, "isMessageComponentInteraction");
    function isMessageComponentButtonInteraction(interaction) {
      return interaction.data.component_type === index_1.ComponentType.Button;
    }
    __name(isMessageComponentButtonInteraction, "isMessageComponentButtonInteraction");
    function isMessageComponentSelectMenuInteraction(interaction) {
      return [
        index_1.ComponentType.StringSelect,
        index_1.ComponentType.UserSelect,
        index_1.ComponentType.RoleSelect,
        index_1.ComponentType.MentionableSelect,
        index_1.ComponentType.ChannelSelect
      ].includes(interaction.data.component_type);
    }
    __name(isMessageComponentSelectMenuInteraction, "isMessageComponentSelectMenuInteraction");
    function isChatInputApplicationCommandInteraction(interaction) {
      return interaction.data.type === index_1.ApplicationCommandType.ChatInput;
    }
    __name(isChatInputApplicationCommandInteraction, "isChatInputApplicationCommandInteraction");
    function isContextMenuApplicationCommandInteraction(interaction) {
      return interaction.data.type === index_1.ApplicationCommandType.Message || interaction.data.type === index_1.ApplicationCommandType.User;
    }
    __name(isContextMenuApplicationCommandInteraction, "isContextMenuApplicationCommandInteraction");
  }
});

// node_modules/discord-api-types/v10.js
var require_v106 = __commonJS({
  "node_modules/discord-api-types/v10.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m3, k2);
      if (!desc || ("get" in desc ? !m3.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: /* @__PURE__ */ __name(function() {
          return m3[k2];
        }, "get") };
      }
      Object.defineProperty(o3, k22, desc);
    }) : (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o3[k22] = m3[k2];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o3, v2) {
      Object.defineProperty(o3, "default", { enumerable: true, value: v2 });
    }) : function(o3, v2) {
      o3["default"] = v2;
    });
    var __exportStar = exports && exports.__exportStar || function(m3, exports2) {
      for (var p3 in m3) if (p3 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p3)) __createBinding(exports2, m3, p3);
    };
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = /* @__PURE__ */ __name(function(o3) {
        ownKeys = Object.getOwnPropertyNames || function(o4) {
          var ar = [];
          for (var k2 in o4) if (Object.prototype.hasOwnProperty.call(o4, k2)) ar[ar.length] = k2;
          return ar;
        };
        return ownKeys(o3);
      }, "ownKeys");
      return function(mod2) {
        if (mod2 && mod2.__esModule) return mod2;
        var result = {};
        if (mod2 != null) {
          for (var k2 = ownKeys(mod2), i3 = 0; i3 < k2.length; i3++) if (k2[i3] !== "default") __createBinding(result, mod2, k2[i3]);
        }
        __setModuleDefault(result, mod2);
        return result;
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Utils = void 0;
    __exportStar(require_v10(), exports);
    __exportStar(require_globals(), exports);
    __exportStar(require_v102(), exports);
    __exportStar(require_v103(), exports);
    __exportStar(require_v104(), exports);
    __exportStar(require_internals(), exports);
    exports.Utils = __importStar(require_v105());
  }
});

// node_modules/discord-api-types/v10.mjs
var import_v10, APIApplicationCommandPermissionsConstant, APIVersion, ActivityFlags, ActivityLocationKind, ActivityPlatform, ActivityType, AllowedMentionsTypes, ApplicationCommandOptionType, ApplicationCommandPermissionType, ApplicationCommandType, ApplicationFlags, ApplicationIdentityProfileDynamicFieldType, ApplicationIntegrationType, ApplicationRoleConnectionMetadataType, ApplicationWebhookEventStatus, ApplicationWebhookEventType, ApplicationWebhookType, AttachmentFlags, AuditLogEvent, AuditLogOptionsType, AutoModerationActionType, AutoModerationRuleEventType, AutoModerationRuleKeywordPresetType, AutoModerationRuleTriggerType, BaseThemeType, ButtonStyle, CDNRoutes, CannotSendMessagesToThisUserErrorCodes, ChannelFlags, ChannelType, ComponentType, ConnectionService, ConnectionVisibility, EmbedFlags, EmbedMediaFlags, EmbedType, EntitlementOwnerType, EntitlementType, EntryPointCommandHandlerType, FormattingPatterns, ForumLayoutType, GatewayCapabilityBits, GatewayCloseCodes, GatewayDispatchEvents, GatewayIntentBits, GatewayOpcodes, GatewayRequestChannelInfoField, GatewayVersion, GuildDefaultMessageNotifications, GuildExplicitContentFilter, GuildFeature, GuildHubType, GuildMFALevel, GuildMemberFlags, GuildNSFWLevel, GuildOnboardingMode, GuildOnboardingPromptType, GuildPremiumTier, GuildScheduledEventEntityType, GuildScheduledEventPrivacyLevel, GuildScheduledEventRecurrenceRuleFrequency, GuildScheduledEventRecurrenceRuleMonth, GuildScheduledEventRecurrenceRuleWeekday, GuildScheduledEventStatus, GuildSystemChannelFlags, GuildVerificationLevel, GuildWidgetStyle, ImageFormat, IntegrationExpireBehavior, InteractionContextType, InteractionResponseType, InteractionType, InviteFlags, InviteTargetType, InviteTargetUsersJobStatus, InviteType, Locale, MembershipScreeningFieldType, MessageActivityType, MessageFlags, MessageReferenceType, MessageSearchAuthorType, MessageSearchEmbedType, MessageSearchHasType, MessageSearchSortMode, MessageType, NameplatePalette, OAuth2Routes, OAuth2Scopes, OverwriteType, PermissionFlagsBits, PollLayoutType, PresenceUpdateStatus, RESTJSONErrorCodes, RPCCloseEventCodes, RPCCommands, RPCDeviceType, RPCErrorCodes, RPCEvents, RPCVersion, RPCVoiceSettingsModeType, RPCVoiceShortcutKeyComboKeyType, ReactionType, RelationshipType, RoleFlags, RouteBases, Routes, SKUFlags, SKUType, SelectMenuDefaultValueType, SeparatorSpacingSize, SortOrderType, StageInstancePrivacyLevel, StatusDisplayType, StickerFormatType, StickerPackApplicationId, StickerType, SubscriptionStatus, TeamMemberMembershipState, TeamMemberRole, TextInputStyle, ThreadAutoArchiveDuration, ThreadMemberFlags, UnfurledMediaItemContentScanMetadataFlags, UnfurledMediaItemFlags, UnfurledMediaItemLoadingState, UserFlags, UserPremiumType, Utils, VideoQualityMode, VoiceChannelEffectSendAnimationType, VoiceConnectionStates, WebhookType, urlSafeCharacters;
var init_v10 = __esm({
  "node_modules/discord-api-types/v10.mjs"() {
    import_v10 = __toESM(require_v106(), 1);
    APIApplicationCommandPermissionsConstant = import_v10.default.APIApplicationCommandPermissionsConstant;
    APIVersion = import_v10.default.APIVersion;
    ActivityFlags = import_v10.default.ActivityFlags;
    ActivityLocationKind = import_v10.default.ActivityLocationKind;
    ActivityPlatform = import_v10.default.ActivityPlatform;
    ActivityType = import_v10.default.ActivityType;
    AllowedMentionsTypes = import_v10.default.AllowedMentionsTypes;
    ApplicationCommandOptionType = import_v10.default.ApplicationCommandOptionType;
    ApplicationCommandPermissionType = import_v10.default.ApplicationCommandPermissionType;
    ApplicationCommandType = import_v10.default.ApplicationCommandType;
    ApplicationFlags = import_v10.default.ApplicationFlags;
    ApplicationIdentityProfileDynamicFieldType = import_v10.default.ApplicationIdentityProfileDynamicFieldType;
    ApplicationIntegrationType = import_v10.default.ApplicationIntegrationType;
    ApplicationRoleConnectionMetadataType = import_v10.default.ApplicationRoleConnectionMetadataType;
    ApplicationWebhookEventStatus = import_v10.default.ApplicationWebhookEventStatus;
    ApplicationWebhookEventType = import_v10.default.ApplicationWebhookEventType;
    ApplicationWebhookType = import_v10.default.ApplicationWebhookType;
    AttachmentFlags = import_v10.default.AttachmentFlags;
    AuditLogEvent = import_v10.default.AuditLogEvent;
    AuditLogOptionsType = import_v10.default.AuditLogOptionsType;
    AutoModerationActionType = import_v10.default.AutoModerationActionType;
    AutoModerationRuleEventType = import_v10.default.AutoModerationRuleEventType;
    AutoModerationRuleKeywordPresetType = import_v10.default.AutoModerationRuleKeywordPresetType;
    AutoModerationRuleTriggerType = import_v10.default.AutoModerationRuleTriggerType;
    BaseThemeType = import_v10.default.BaseThemeType;
    ButtonStyle = import_v10.default.ButtonStyle;
    CDNRoutes = import_v10.default.CDNRoutes;
    CannotSendMessagesToThisUserErrorCodes = import_v10.default.CannotSendMessagesToThisUserErrorCodes;
    ChannelFlags = import_v10.default.ChannelFlags;
    ChannelType = import_v10.default.ChannelType;
    ComponentType = import_v10.default.ComponentType;
    ConnectionService = import_v10.default.ConnectionService;
    ConnectionVisibility = import_v10.default.ConnectionVisibility;
    EmbedFlags = import_v10.default.EmbedFlags;
    EmbedMediaFlags = import_v10.default.EmbedMediaFlags;
    EmbedType = import_v10.default.EmbedType;
    EntitlementOwnerType = import_v10.default.EntitlementOwnerType;
    EntitlementType = import_v10.default.EntitlementType;
    EntryPointCommandHandlerType = import_v10.default.EntryPointCommandHandlerType;
    FormattingPatterns = import_v10.default.FormattingPatterns;
    ForumLayoutType = import_v10.default.ForumLayoutType;
    GatewayCapabilityBits = import_v10.default.GatewayCapabilityBits;
    GatewayCloseCodes = import_v10.default.GatewayCloseCodes;
    GatewayDispatchEvents = import_v10.default.GatewayDispatchEvents;
    GatewayIntentBits = import_v10.default.GatewayIntentBits;
    GatewayOpcodes = import_v10.default.GatewayOpcodes;
    GatewayRequestChannelInfoField = import_v10.default.GatewayRequestChannelInfoField;
    GatewayVersion = import_v10.default.GatewayVersion;
    GuildDefaultMessageNotifications = import_v10.default.GuildDefaultMessageNotifications;
    GuildExplicitContentFilter = import_v10.default.GuildExplicitContentFilter;
    GuildFeature = import_v10.default.GuildFeature;
    GuildHubType = import_v10.default.GuildHubType;
    GuildMFALevel = import_v10.default.GuildMFALevel;
    GuildMemberFlags = import_v10.default.GuildMemberFlags;
    GuildNSFWLevel = import_v10.default.GuildNSFWLevel;
    GuildOnboardingMode = import_v10.default.GuildOnboardingMode;
    GuildOnboardingPromptType = import_v10.default.GuildOnboardingPromptType;
    GuildPremiumTier = import_v10.default.GuildPremiumTier;
    GuildScheduledEventEntityType = import_v10.default.GuildScheduledEventEntityType;
    GuildScheduledEventPrivacyLevel = import_v10.default.GuildScheduledEventPrivacyLevel;
    GuildScheduledEventRecurrenceRuleFrequency = import_v10.default.GuildScheduledEventRecurrenceRuleFrequency;
    GuildScheduledEventRecurrenceRuleMonth = import_v10.default.GuildScheduledEventRecurrenceRuleMonth;
    GuildScheduledEventRecurrenceRuleWeekday = import_v10.default.GuildScheduledEventRecurrenceRuleWeekday;
    GuildScheduledEventStatus = import_v10.default.GuildScheduledEventStatus;
    GuildSystemChannelFlags = import_v10.default.GuildSystemChannelFlags;
    GuildVerificationLevel = import_v10.default.GuildVerificationLevel;
    GuildWidgetStyle = import_v10.default.GuildWidgetStyle;
    ImageFormat = import_v10.default.ImageFormat;
    IntegrationExpireBehavior = import_v10.default.IntegrationExpireBehavior;
    InteractionContextType = import_v10.default.InteractionContextType;
    InteractionResponseType = import_v10.default.InteractionResponseType;
    InteractionType = import_v10.default.InteractionType;
    InviteFlags = import_v10.default.InviteFlags;
    InviteTargetType = import_v10.default.InviteTargetType;
    InviteTargetUsersJobStatus = import_v10.default.InviteTargetUsersJobStatus;
    InviteType = import_v10.default.InviteType;
    Locale = import_v10.default.Locale;
    MembershipScreeningFieldType = import_v10.default.MembershipScreeningFieldType;
    MessageActivityType = import_v10.default.MessageActivityType;
    MessageFlags = import_v10.default.MessageFlags;
    MessageReferenceType = import_v10.default.MessageReferenceType;
    MessageSearchAuthorType = import_v10.default.MessageSearchAuthorType;
    MessageSearchEmbedType = import_v10.default.MessageSearchEmbedType;
    MessageSearchHasType = import_v10.default.MessageSearchHasType;
    MessageSearchSortMode = import_v10.default.MessageSearchSortMode;
    MessageType = import_v10.default.MessageType;
    NameplatePalette = import_v10.default.NameplatePalette;
    OAuth2Routes = import_v10.default.OAuth2Routes;
    OAuth2Scopes = import_v10.default.OAuth2Scopes;
    OverwriteType = import_v10.default.OverwriteType;
    PermissionFlagsBits = import_v10.default.PermissionFlagsBits;
    PollLayoutType = import_v10.default.PollLayoutType;
    PresenceUpdateStatus = import_v10.default.PresenceUpdateStatus;
    RESTJSONErrorCodes = import_v10.default.RESTJSONErrorCodes;
    RPCCloseEventCodes = import_v10.default.RPCCloseEventCodes;
    RPCCommands = import_v10.default.RPCCommands;
    RPCDeviceType = import_v10.default.RPCDeviceType;
    RPCErrorCodes = import_v10.default.RPCErrorCodes;
    RPCEvents = import_v10.default.RPCEvents;
    RPCVersion = import_v10.default.RPCVersion;
    RPCVoiceSettingsModeType = import_v10.default.RPCVoiceSettingsModeType;
    RPCVoiceShortcutKeyComboKeyType = import_v10.default.RPCVoiceShortcutKeyComboKeyType;
    ReactionType = import_v10.default.ReactionType;
    RelationshipType = import_v10.default.RelationshipType;
    RoleFlags = import_v10.default.RoleFlags;
    RouteBases = import_v10.default.RouteBases;
    Routes = import_v10.default.Routes;
    SKUFlags = import_v10.default.SKUFlags;
    SKUType = import_v10.default.SKUType;
    SelectMenuDefaultValueType = import_v10.default.SelectMenuDefaultValueType;
    SeparatorSpacingSize = import_v10.default.SeparatorSpacingSize;
    SortOrderType = import_v10.default.SortOrderType;
    StageInstancePrivacyLevel = import_v10.default.StageInstancePrivacyLevel;
    StatusDisplayType = import_v10.default.StatusDisplayType;
    StickerFormatType = import_v10.default.StickerFormatType;
    StickerPackApplicationId = import_v10.default.StickerPackApplicationId;
    StickerType = import_v10.default.StickerType;
    SubscriptionStatus = import_v10.default.SubscriptionStatus;
    TeamMemberMembershipState = import_v10.default.TeamMemberMembershipState;
    TeamMemberRole = import_v10.default.TeamMemberRole;
    TextInputStyle = import_v10.default.TextInputStyle;
    ThreadAutoArchiveDuration = import_v10.default.ThreadAutoArchiveDuration;
    ThreadMemberFlags = import_v10.default.ThreadMemberFlags;
    UnfurledMediaItemContentScanMetadataFlags = import_v10.default.UnfurledMediaItemContentScanMetadataFlags;
    UnfurledMediaItemFlags = import_v10.default.UnfurledMediaItemFlags;
    UnfurledMediaItemLoadingState = import_v10.default.UnfurledMediaItemLoadingState;
    UserFlags = import_v10.default.UserFlags;
    UserPremiumType = import_v10.default.UserPremiumType;
    Utils = import_v10.default.Utils;
    VideoQualityMode = import_v10.default.VideoQualityMode;
    VoiceChannelEffectSendAnimationType = import_v10.default.VoiceChannelEffectSendAnimationType;
    VoiceConnectionStates = import_v10.default.VoiceConnectionStates;
    WebhookType = import_v10.default.WebhookType;
    urlSafeCharacters = import_v10.default.urlSafeCharacters;
  }
});

// node_modules/discord-interactions/dist/util.js
var require_util = __commonJS({
  "node_modules/discord-interactions/dist/util.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.concatUint8Arrays = exports.valueToUint8Array = exports.subtleCrypto = void 0;
    function getSubtleCrypto() {
      if (typeof window !== "undefined" && window.crypto) {
        return window.crypto.subtle;
      }
      if (typeof globalThis !== "undefined" && globalThis.crypto) {
        return globalThis.crypto.subtle;
      }
      if (typeof crypto !== "undefined") {
        return crypto.subtle;
      }
      if (typeof __require === "function") {
        const cryptoPackage = "node:crypto";
        const crypto2 = __require(cryptoPackage);
        return crypto2.webcrypto.subtle;
      }
      throw new Error("No Web Crypto API implementation found");
    }
    __name(getSubtleCrypto, "getSubtleCrypto");
    exports.subtleCrypto = getSubtleCrypto();
    function valueToUint8Array(value, format) {
      if (value == null) {
        return new Uint8Array();
      }
      if (typeof value === "string") {
        if (format === "hex") {
          const matches = value.match(/.{1,2}/g);
          if (matches == null) {
            throw new Error("Value is not a valid hex string");
          }
          const hexVal = matches.map((byte) => Number.parseInt(byte, 16));
          return new Uint8Array(hexVal);
        }
        return new TextEncoder().encode(value);
      }
      try {
        if (Buffer.isBuffer(value)) {
          return new Uint8Array(value);
        }
      } catch (_ex) {
      }
      if (value instanceof ArrayBuffer) {
        return new Uint8Array(value);
      }
      if (value instanceof Uint8Array) {
        return value;
      }
      throw new Error("Unrecognized value type, must be one of: string, Buffer, ArrayBuffer, Uint8Array");
    }
    __name(valueToUint8Array, "valueToUint8Array");
    exports.valueToUint8Array = valueToUint8Array;
    function concatUint8Arrays(arr1, arr2) {
      const merged = new Uint8Array(arr1.length + arr2.length);
      merged.set(arr1);
      merged.set(arr2, arr1.length);
      return merged;
    }
    __name(concatUint8Arrays, "concatUint8Arrays");
    exports.concatUint8Arrays = concatUint8Arrays;
  }
});

// node_modules/discord-interactions/dist/webhooks.js
var require_webhooks = __commonJS({
  "node_modules/discord-interactions/dist/webhooks.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.WebhookEventType = exports.WebhookType = void 0;
    var WebhookType2;
    (function(WebhookType3) {
      WebhookType3[WebhookType3["PING"] = 0] = "PING";
      WebhookType3[WebhookType3["EVENT"] = 1] = "EVENT";
    })(WebhookType2 || (exports.WebhookType = WebhookType2 = {}));
    var WebhookEventType;
    (function(WebhookEventType2) {
      WebhookEventType2["APPLICATION_AUTHORIZED"] = "APPLICATION_AUTHORIZED";
      WebhookEventType2["APPLICATION_DEAUTHORIZED"] = "APPLICATION_DEAUTHORIZED";
      WebhookEventType2["ENTITLEMENT_CREATE"] = "ENTITLEMENT_CREATE";
      WebhookEventType2["QUEST_USER_ENROLLMENT"] = "QUEST_USER_ENROLLMENT";
      WebhookEventType2["LOBBY_MESSAGE_CREATE"] = "LOBBY_MESSAGE_CREATE";
      WebhookEventType2["LOBBY_MESSAGE_UPDATE"] = "LOBBY_MESSAGE_UPDATE";
      WebhookEventType2["LOBBY_MESSAGE_DELETE"] = "LOBBY_MESSAGE_DELETE";
      WebhookEventType2["GAME_DIRECT_MESSAGE_CREATE"] = "GAME_DIRECT_MESSAGE_CREATE";
      WebhookEventType2["GAME_DIRECT_MESSAGE_UPDATE"] = "GAME_DIRECT_MESSAGE_UPDATE";
      WebhookEventType2["GAME_DIRECT_MESSAGE_DELETE"] = "GAME_DIRECT_MESSAGE_DELETE";
    })(WebhookEventType || (exports.WebhookEventType = WebhookEventType = {}));
  }
});

// node_modules/discord-interactions/dist/components.js
var require_components = __commonJS({
  "node_modules/discord-interactions/dist/components.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SeparatorSpacingTypes = exports.TextStyleTypes = exports.ChannelTypes = exports.ButtonStyleTypes = exports.MessageComponentTypes = void 0;
    var MessageComponentTypes;
    (function(MessageComponentTypes2) {
      MessageComponentTypes2[MessageComponentTypes2["ACTION_ROW"] = 1] = "ACTION_ROW";
      MessageComponentTypes2[MessageComponentTypes2["BUTTON"] = 2] = "BUTTON";
      MessageComponentTypes2[MessageComponentTypes2["STRING_SELECT"] = 3] = "STRING_SELECT";
      MessageComponentTypes2[MessageComponentTypes2["INPUT_TEXT"] = 4] = "INPUT_TEXT";
      MessageComponentTypes2[MessageComponentTypes2["USER_SELECT"] = 5] = "USER_SELECT";
      MessageComponentTypes2[MessageComponentTypes2["ROLE_SELECT"] = 6] = "ROLE_SELECT";
      MessageComponentTypes2[MessageComponentTypes2["MENTIONABLE_SELECT"] = 7] = "MENTIONABLE_SELECT";
      MessageComponentTypes2[MessageComponentTypes2["CHANNEL_SELECT"] = 8] = "CHANNEL_SELECT";
      MessageComponentTypes2[MessageComponentTypes2["SECTION"] = 9] = "SECTION";
      MessageComponentTypes2[MessageComponentTypes2["TEXT_DISPLAY"] = 10] = "TEXT_DISPLAY";
      MessageComponentTypes2[MessageComponentTypes2["THUMBNAIL"] = 11] = "THUMBNAIL";
      MessageComponentTypes2[MessageComponentTypes2["MEDIA_GALLERY"] = 12] = "MEDIA_GALLERY";
      MessageComponentTypes2[MessageComponentTypes2["FILE"] = 13] = "FILE";
      MessageComponentTypes2[MessageComponentTypes2["SEPARATOR"] = 14] = "SEPARATOR";
      MessageComponentTypes2[MessageComponentTypes2["CONTAINER"] = 17] = "CONTAINER";
      MessageComponentTypes2[MessageComponentTypes2["LABEL"] = 18] = "LABEL";
    })(MessageComponentTypes || (exports.MessageComponentTypes = MessageComponentTypes = {}));
    var ButtonStyleTypes;
    (function(ButtonStyleTypes2) {
      ButtonStyleTypes2[ButtonStyleTypes2["PRIMARY"] = 1] = "PRIMARY";
      ButtonStyleTypes2[ButtonStyleTypes2["SECONDARY"] = 2] = "SECONDARY";
      ButtonStyleTypes2[ButtonStyleTypes2["SUCCESS"] = 3] = "SUCCESS";
      ButtonStyleTypes2[ButtonStyleTypes2["DANGER"] = 4] = "DANGER";
      ButtonStyleTypes2[ButtonStyleTypes2["LINK"] = 5] = "LINK";
      ButtonStyleTypes2[ButtonStyleTypes2["PREMIUM"] = 6] = "PREMIUM";
    })(ButtonStyleTypes || (exports.ButtonStyleTypes = ButtonStyleTypes = {}));
    var ChannelTypes;
    (function(ChannelTypes2) {
      ChannelTypes2[ChannelTypes2["GUILD_TEXT"] = 0] = "GUILD_TEXT";
      ChannelTypes2[ChannelTypes2["DM"] = 1] = "DM";
      ChannelTypes2[ChannelTypes2["GUILD_VOICE"] = 2] = "GUILD_VOICE";
      ChannelTypes2[ChannelTypes2["GROUP_DM"] = 3] = "GROUP_DM";
      ChannelTypes2[ChannelTypes2["GUILD_CATEGORY"] = 4] = "GUILD_CATEGORY";
      ChannelTypes2[ChannelTypes2["GUILD_ANNOUNCEMENT"] = 5] = "GUILD_ANNOUNCEMENT";
      ChannelTypes2[ChannelTypes2["GUILD_STORE"] = 6] = "GUILD_STORE";
      ChannelTypes2[ChannelTypes2["ANNOUNCEMENT_THREAD"] = 10] = "ANNOUNCEMENT_THREAD";
      ChannelTypes2[ChannelTypes2["PUBLIC_THREAD"] = 11] = "PUBLIC_THREAD";
      ChannelTypes2[ChannelTypes2["PRIVATE_THREAD"] = 12] = "PRIVATE_THREAD";
      ChannelTypes2[ChannelTypes2["GUILD_STAGE_VOICE"] = 13] = "GUILD_STAGE_VOICE";
      ChannelTypes2[ChannelTypes2["GUILD_DIRECTORY"] = 14] = "GUILD_DIRECTORY";
      ChannelTypes2[ChannelTypes2["GUILD_FORUM"] = 15] = "GUILD_FORUM";
      ChannelTypes2[ChannelTypes2["GUILD_MEDIA"] = 16] = "GUILD_MEDIA";
    })(ChannelTypes || (exports.ChannelTypes = ChannelTypes = {}));
    var TextStyleTypes;
    (function(TextStyleTypes2) {
      TextStyleTypes2[TextStyleTypes2["SHORT"] = 1] = "SHORT";
      TextStyleTypes2[TextStyleTypes2["PARAGRAPH"] = 2] = "PARAGRAPH";
    })(TextStyleTypes || (exports.TextStyleTypes = TextStyleTypes = {}));
    var SeparatorSpacingTypes;
    (function(SeparatorSpacingTypes2) {
      SeparatorSpacingTypes2[SeparatorSpacingTypes2["SMALL"] = 1] = "SMALL";
      SeparatorSpacingTypes2[SeparatorSpacingTypes2["LARGE"] = 2] = "LARGE";
    })(SeparatorSpacingTypes || (exports.SeparatorSpacingTypes = SeparatorSpacingTypes = {}));
  }
});

// node_modules/discord-interactions/dist/index.js
var require_dist = __commonJS({
  "node_modules/discord-interactions/dist/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m3, k2);
      if (!desc || ("get" in desc ? !m3.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: /* @__PURE__ */ __name(function() {
          return m3[k2];
        }, "get") };
      }
      Object.defineProperty(o3, k22, desc);
    }) : (function(o3, m3, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o3[k22] = m3[k2];
    }));
    var __exportStar = exports && exports.__exportStar || function(m3, exports2) {
      for (var p3 in m3) if (p3 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p3)) __createBinding(exports2, m3, p3);
    };
    var __awaiter = exports && exports.__awaiter || function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve) {
          resolve(value);
        });
      }
      __name(adopt, "adopt");
      return new (P2 || (P2 = Promise))(function(resolve, reject) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e3) {
            reject(e3);
          }
        }
        __name(fulfilled, "fulfilled");
        function rejected2(value) {
          try {
            step(generator["throw"](value));
          } catch (e3) {
            reject(e3);
          }
        }
        __name(rejected2, "rejected");
        function step(result) {
          result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected2);
        }
        __name(step, "step");
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.verifyWebhookEventMiddleware = exports.verifyKeyMiddleware = exports.verifyKey = exports.InteractionResponseFlags = exports.InteractionResponseType = exports.InteractionType = void 0;
    var util_1 = require_util();
    var webhooks_1 = require_webhooks();
    var InteractionType2;
    (function(InteractionType3) {
      InteractionType3[InteractionType3["PING"] = 1] = "PING";
      InteractionType3[InteractionType3["APPLICATION_COMMAND"] = 2] = "APPLICATION_COMMAND";
      InteractionType3[InteractionType3["MESSAGE_COMPONENT"] = 3] = "MESSAGE_COMPONENT";
      InteractionType3[InteractionType3["APPLICATION_COMMAND_AUTOCOMPLETE"] = 4] = "APPLICATION_COMMAND_AUTOCOMPLETE";
      InteractionType3[InteractionType3["MODAL_SUBMIT"] = 5] = "MODAL_SUBMIT";
    })(InteractionType2 || (exports.InteractionType = InteractionType2 = {}));
    var InteractionResponseType2;
    (function(InteractionResponseType3) {
      InteractionResponseType3[InteractionResponseType3["PONG"] = 1] = "PONG";
      InteractionResponseType3[InteractionResponseType3["CHANNEL_MESSAGE_WITH_SOURCE"] = 4] = "CHANNEL_MESSAGE_WITH_SOURCE";
      InteractionResponseType3[InteractionResponseType3["DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE"] = 5] = "DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE";
      InteractionResponseType3[InteractionResponseType3["DEFERRED_UPDATE_MESSAGE"] = 6] = "DEFERRED_UPDATE_MESSAGE";
      InteractionResponseType3[InteractionResponseType3["UPDATE_MESSAGE"] = 7] = "UPDATE_MESSAGE";
      InteractionResponseType3[InteractionResponseType3["APPLICATION_COMMAND_AUTOCOMPLETE_RESULT"] = 8] = "APPLICATION_COMMAND_AUTOCOMPLETE_RESULT";
      InteractionResponseType3[InteractionResponseType3["MODAL"] = 9] = "MODAL";
      InteractionResponseType3[InteractionResponseType3["PREMIUM_REQUIRED"] = 10] = "PREMIUM_REQUIRED";
      InteractionResponseType3[InteractionResponseType3["LAUNCH_ACTIVITY"] = 12] = "LAUNCH_ACTIVITY";
    })(InteractionResponseType2 || (exports.InteractionResponseType = InteractionResponseType2 = {}));
    var InteractionResponseFlags;
    (function(InteractionResponseFlags2) {
      InteractionResponseFlags2[InteractionResponseFlags2["EPHEMERAL"] = 64] = "EPHEMERAL";
      InteractionResponseFlags2[InteractionResponseFlags2["IS_COMPONENTS_V2"] = 32768] = "IS_COMPONENTS_V2";
    })(InteractionResponseFlags || (exports.InteractionResponseFlags = InteractionResponseFlags = {}));
    function verifyKey2(rawBody, signature, timestamp2, clientPublicKey) {
      return __awaiter(this, void 0, void 0, function* () {
        try {
          const timestampData = (0, util_1.valueToUint8Array)(timestamp2);
          const bodyData = (0, util_1.valueToUint8Array)(rawBody);
          const message = (0, util_1.concatUint8Arrays)(timestampData, bodyData);
          const publicKey = typeof clientPublicKey === "string" ? yield util_1.subtleCrypto.importKey("raw", (0, util_1.valueToUint8Array)(clientPublicKey, "hex"), {
            name: "ed25519",
            namedCurve: "ed25519"
          }, false, ["verify"]) : clientPublicKey;
          const isValid = yield util_1.subtleCrypto.verify({
            name: "ed25519"
          }, publicKey, (0, util_1.valueToUint8Array)(signature, "hex"), message);
          return isValid;
        } catch (_ex) {
          return false;
        }
      });
    }
    __name(verifyKey2, "verifyKey");
    exports.verifyKey = verifyKey2;
    function verifyKeyMiddleware(clientPublicKey) {
      if (!clientPublicKey) {
        throw new Error("You must specify a Discord client public key");
      }
      return (req, res, next) => __awaiter(this, void 0, void 0, function* () {
        const timestamp2 = req.header("X-Signature-Timestamp") || "";
        const signature = req.header("X-Signature-Ed25519") || "";
        if (!timestamp2 || !signature) {
          res.statusCode = 401;
          res.end("[discord-interactions] Invalid signature");
          return;
        }
        function onBodyComplete(rawBody) {
          return __awaiter(this, void 0, void 0, function* () {
            const isValid = yield verifyKey2(rawBody, signature, timestamp2, clientPublicKey);
            if (!isValid) {
              res.statusCode = 401;
              res.end("[discord-interactions] Invalid signature");
              return;
            }
            const body = JSON.parse(rawBody.toString("utf-8")) || {};
            if (body.type === InteractionType2.PING) {
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({
                type: InteractionResponseType2.PONG
              }));
              return;
            }
            req.body = body;
            next();
          });
        }
        __name(onBodyComplete, "onBodyComplete");
        if (req.body) {
          if (Buffer.isBuffer(req.body)) {
            yield onBodyComplete(req.body);
          } else if (typeof req.body === "string") {
            yield onBodyComplete(Buffer.from(req.body, "utf-8"));
          } else {
            console.warn("[discord-interactions]: req.body was tampered with, probably by some other middleware. We recommend disabling middleware for interaction routes so that req.body is a raw buffer.");
            yield onBodyComplete(Buffer.from(JSON.stringify(req.body), "utf-8"));
          }
        } else {
          const chunks = [];
          req.on("data", (chunk2) => {
            chunks.push(chunk2);
          });
          req.on("end", () => __awaiter(this, void 0, void 0, function* () {
            const rawBody = Buffer.concat(chunks);
            yield onBodyComplete(rawBody);
          }));
        }
      });
    }
    __name(verifyKeyMiddleware, "verifyKeyMiddleware");
    exports.verifyKeyMiddleware = verifyKeyMiddleware;
    function verifyWebhookEventMiddleware(clientPublicKey) {
      if (!clientPublicKey) {
        throw new Error("You must specify a Discord client public key");
      }
      return (req, res, next) => __awaiter(this, void 0, void 0, function* () {
        const timestamp2 = req.header("X-Signature-Timestamp") || "";
        const signature = req.header("X-Signature-Ed25519") || "";
        if (!timestamp2 || !signature) {
          res.statusCode = 401;
          res.end("[discord-interactions] Invalid signature");
          return;
        }
        function onBodyComplete(rawBody) {
          return __awaiter(this, void 0, void 0, function* () {
            const isValid = yield verifyKey2(rawBody, signature, timestamp2, clientPublicKey);
            if (!isValid) {
              res.statusCode = 401;
              res.end("[discord-interactions] Invalid signature");
              return;
            }
            const body = JSON.parse(rawBody.toString("utf-8")) || {};
            if (body.type === webhooks_1.WebhookType.PING) {
              res.statusCode = 204;
              res.end();
              return;
            }
            req.body = body;
            res.statusCode = 204;
            res.end();
            next();
          });
        }
        __name(onBodyComplete, "onBodyComplete");
        if (req.body) {
          if (Buffer.isBuffer(req.body)) {
            yield onBodyComplete(req.body);
          } else if (typeof req.body === "string") {
            yield onBodyComplete(Buffer.from(req.body, "utf-8"));
          } else {
            console.warn("[discord-interactions]: req.body was tampered with, probably by some other middleware. We recommend disabling middleware for webhook event routes so that req.body is a raw buffer.");
            yield onBodyComplete(Buffer.from(JSON.stringify(req.body), "utf-8"));
          }
        } else {
          const chunks = [];
          req.on("data", (chunk2) => {
            chunks.push(chunk2);
          });
          req.on("end", () => __awaiter(this, void 0, void 0, function* () {
            const rawBody = Buffer.concat(chunks);
            yield onBodyComplete(rawBody);
          }));
        }
      });
    }
    __name(verifyWebhookEventMiddleware, "verifyWebhookEventMiddleware");
    exports.verifyWebhookEventMiddleware = verifyWebhookEventMiddleware;
    __exportStar(require_components(), exports);
    __exportStar(require_webhooks(), exports);
  }
});

// src/worker/utility/discord.ts
var API, CDN, DISCORD_EPOCH, botFetch, snowflakeToMs, snowflakeToUnix, userMention, timestamp, isoToUnix, hashUrl, avatarUrl, customAvatarUrl, defaultAvatarUrl, bannerUrl, guildIconUrl;
var init_discord = __esm({
  "src/worker/utility/discord.ts"() {
    "use strict";
    API = "https://discord.com/api/v10";
    CDN = "https://cdn.discordapp.com";
    DISCORD_EPOCH = 1420070400000n;
    botFetch = /* @__PURE__ */ __name((env, path, init = {}) => {
      const { reason, ...rest } = init;
      const headers = new Headers(rest.headers);
      headers.set("Authorization", `Bot ${env.DISCORD_TOKEN}`);
      if (rest.body) headers.set("Content-Type", "application/json");
      if (reason) headers.set("X-Audit-Log-Reason", reason);
      return fetch(`${API}${path}`, { ...rest, headers });
    }, "botFetch");
    snowflakeToMs = /* @__PURE__ */ __name((id) => Number((BigInt(id) >> 22n) + DISCORD_EPOCH), "snowflakeToMs");
    snowflakeToUnix = /* @__PURE__ */ __name((id) => Math.floor(snowflakeToMs(id) / 1e3), "snowflakeToUnix");
    userMention = /* @__PURE__ */ __name((id) => `<@${id}>`, "userMention");
    timestamp = /* @__PURE__ */ __name((unixSeconds, style) => `<t:${unixSeconds}:${style}>`, "timestamp");
    isoToUnix = /* @__PURE__ */ __name((iso) => Math.floor(Date.parse(iso) / 1e3), "isoToUnix");
    hashUrl = /* @__PURE__ */ __name((path, hash2, size, extension) => {
      const ext = extension ?? (hash2.startsWith("a_") ? "gif" : "webp");
      return `${CDN}/${path}/${hash2}.${ext}?size=${size}`;
    }, "hashUrl");
    avatarUrl = /* @__PURE__ */ __name((user, {
      extension,
      size = 1024
    } = {}) => user.avatar ? hashUrl(`avatars/${user.id}`, user.avatar, size, extension) : defaultAvatarUrl(user), "avatarUrl");
    customAvatarUrl = /* @__PURE__ */ __name((user, size = 1024) => user.avatar ? avatarUrl(user, { size }) : null, "customAvatarUrl");
    defaultAvatarUrl = /* @__PURE__ */ __name((user) => {
      const index = user.discriminator === "0" ? Number((BigInt(user.id) >> 22n) % 6n) : Number(user.discriminator) % 5;
      return `${CDN}/embed/avatars/${index}.png`;
    }, "defaultAvatarUrl");
    bannerUrl = /* @__PURE__ */ __name((user, size = 1024) => user.banner ? hashUrl(`banners/${user.id}`, user.banner, size) : null, "bannerUrl");
    guildIconUrl = /* @__PURE__ */ __name((guild, size = 512) => guild.icon ? hashUrl(`icons/${guild.id}`, guild.icon, size) : null, "guildIconUrl");
  }
});

// src/worker/utility/style.ts
var STYLE, sleep, applyStyle;
var init_style = __esm({
  "src/worker/utility/style.ts"() {
    "use strict";
    init_discord();
    STYLE = {
      display_name_font_id: 10,
      display_name_effect_id: 3,
      display_name_colors: [16777215]
    };
    sleep = /* @__PURE__ */ __name((ms) => new Promise((resolve) => setTimeout(resolve, ms)), "sleep");
    applyStyle = /* @__PURE__ */ __name(async (env, guildId, { retries = 0 } = {}) => {
      for (let attempt = 0; ; attempt++) {
        const res = await botFetch(env, `/guilds/${guildId}/members/@me`, {
          method: "PATCH",
          body: JSON.stringify(STYLE)
        });
        if (res.ok) {
          const member = await res.json();
          return {
            ok: true,
            status: res.status,
            styles: member.display_name_styles
          };
        }
        const error = await res.text();
        const retryable = res.status === 404 || res.status === 429 || res.status >= 500;
        if (!retryable || attempt >= retries)
          return { ok: false, status: res.status, error };
        await sleep(1e3 * (attempt + 1));
      }
    }, "applyStyle");
  }
});

// node_modules/lodash/isArray.js
var require_isArray = __commonJS({
  "node_modules/lodash/isArray.js"(exports, module) {
    var isArray = Array.isArray;
    module.exports = isArray;
  }
});

// node_modules/lodash/_freeGlobal.js
var require_freeGlobal = __commonJS({
  "node_modules/lodash/_freeGlobal.js"(exports, module) {
    var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
    module.exports = freeGlobal;
  }
});

// node_modules/lodash/_root.js
var require_root = __commonJS({
  "node_modules/lodash/_root.js"(exports, module) {
    var freeGlobal = require_freeGlobal();
    var freeSelf = typeof self == "object" && self && self.Object === Object && self;
    var root = freeGlobal || freeSelf || Function("return this")();
    module.exports = root;
  }
});

// node_modules/lodash/_Symbol.js
var require_Symbol = __commonJS({
  "node_modules/lodash/_Symbol.js"(exports, module) {
    var root = require_root();
    var Symbol2 = root.Symbol;
    module.exports = Symbol2;
  }
});

// node_modules/lodash/_getRawTag.js
var require_getRawTag = __commonJS({
  "node_modules/lodash/_getRawTag.js"(exports, module) {
    var Symbol2 = require_Symbol();
    var objectProto = Object.prototype;
    var hasOwnProperty = objectProto.hasOwnProperty;
    var nativeObjectToString = objectProto.toString;
    var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
    function getRawTag(value) {
      var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
      try {
        value[symToStringTag] = void 0;
        var unmasked = true;
      } catch (e3) {
      }
      var result = nativeObjectToString.call(value);
      if (unmasked) {
        if (isOwn) {
          value[symToStringTag] = tag;
        } else {
          delete value[symToStringTag];
        }
      }
      return result;
    }
    __name(getRawTag, "getRawTag");
    module.exports = getRawTag;
  }
});

// node_modules/lodash/_objectToString.js
var require_objectToString = __commonJS({
  "node_modules/lodash/_objectToString.js"(exports, module) {
    var objectProto = Object.prototype;
    var nativeObjectToString = objectProto.toString;
    function objectToString(value) {
      return nativeObjectToString.call(value);
    }
    __name(objectToString, "objectToString");
    module.exports = objectToString;
  }
});

// node_modules/lodash/_baseGetTag.js
var require_baseGetTag = __commonJS({
  "node_modules/lodash/_baseGetTag.js"(exports, module) {
    var Symbol2 = require_Symbol();
    var getRawTag = require_getRawTag();
    var objectToString = require_objectToString();
    var nullTag = "[object Null]";
    var undefinedTag = "[object Undefined]";
    var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
    function baseGetTag(value) {
      if (value == null) {
        return value === void 0 ? undefinedTag : nullTag;
      }
      return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
    }
    __name(baseGetTag, "baseGetTag");
    module.exports = baseGetTag;
  }
});

// node_modules/lodash/isObjectLike.js
var require_isObjectLike = __commonJS({
  "node_modules/lodash/isObjectLike.js"(exports, module) {
    function isObjectLike(value) {
      return value != null && typeof value == "object";
    }
    __name(isObjectLike, "isObjectLike");
    module.exports = isObjectLike;
  }
});

// node_modules/lodash/isSymbol.js
var require_isSymbol = __commonJS({
  "node_modules/lodash/isSymbol.js"(exports, module) {
    var baseGetTag = require_baseGetTag();
    var isObjectLike = require_isObjectLike();
    var symbolTag = "[object Symbol]";
    function isSymbol(value) {
      return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
    }
    __name(isSymbol, "isSymbol");
    module.exports = isSymbol;
  }
});

// node_modules/lodash/_isKey.js
var require_isKey = __commonJS({
  "node_modules/lodash/_isKey.js"(exports, module) {
    var isArray = require_isArray();
    var isSymbol = require_isSymbol();
    var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
    var reIsPlainProp = /^\w*$/;
    function isKey(value, object) {
      if (isArray(value)) {
        return false;
      }
      var type = typeof value;
      if (type == "number" || type == "symbol" || type == "boolean" || value == null || isSymbol(value)) {
        return true;
      }
      return reIsPlainProp.test(value) || !reIsDeepProp.test(value) || object != null && value in Object(object);
    }
    __name(isKey, "isKey");
    module.exports = isKey;
  }
});

// node_modules/lodash/isObject.js
var require_isObject = __commonJS({
  "node_modules/lodash/isObject.js"(exports, module) {
    function isObject(value) {
      var type = typeof value;
      return value != null && (type == "object" || type == "function");
    }
    __name(isObject, "isObject");
    module.exports = isObject;
  }
});

// node_modules/lodash/isFunction.js
var require_isFunction = __commonJS({
  "node_modules/lodash/isFunction.js"(exports, module) {
    var baseGetTag = require_baseGetTag();
    var isObject = require_isObject();
    var asyncTag = "[object AsyncFunction]";
    var funcTag = "[object Function]";
    var genTag = "[object GeneratorFunction]";
    var proxyTag = "[object Proxy]";
    function isFunction(value) {
      if (!isObject(value)) {
        return false;
      }
      var tag = baseGetTag(value);
      return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
    }
    __name(isFunction, "isFunction");
    module.exports = isFunction;
  }
});

// node_modules/lodash/_coreJsData.js
var require_coreJsData = __commonJS({
  "node_modules/lodash/_coreJsData.js"(exports, module) {
    var root = require_root();
    var coreJsData = root["__core-js_shared__"];
    module.exports = coreJsData;
  }
});

// node_modules/lodash/_isMasked.js
var require_isMasked = __commonJS({
  "node_modules/lodash/_isMasked.js"(exports, module) {
    var coreJsData = require_coreJsData();
    var maskSrcKey = (function() {
      var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
      return uid ? "Symbol(src)_1." + uid : "";
    })();
    function isMasked(func) {
      return !!maskSrcKey && maskSrcKey in func;
    }
    __name(isMasked, "isMasked");
    module.exports = isMasked;
  }
});

// node_modules/lodash/_toSource.js
var require_toSource = __commonJS({
  "node_modules/lodash/_toSource.js"(exports, module) {
    var funcProto = Function.prototype;
    var funcToString = funcProto.toString;
    function toSource(func) {
      if (func != null) {
        try {
          return funcToString.call(func);
        } catch (e3) {
        }
        try {
          return func + "";
        } catch (e3) {
        }
      }
      return "";
    }
    __name(toSource, "toSource");
    module.exports = toSource;
  }
});

// node_modules/lodash/_baseIsNative.js
var require_baseIsNative = __commonJS({
  "node_modules/lodash/_baseIsNative.js"(exports, module) {
    var isFunction = require_isFunction();
    var isMasked = require_isMasked();
    var isObject = require_isObject();
    var toSource = require_toSource();
    var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
    var reIsHostCtor = /^\[object .+?Constructor\]$/;
    var funcProto = Function.prototype;
    var objectProto = Object.prototype;
    var funcToString = funcProto.toString;
    var hasOwnProperty = objectProto.hasOwnProperty;
    var reIsNative = RegExp(
      "^" + funcToString.call(hasOwnProperty).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
    );
    function baseIsNative(value) {
      if (!isObject(value) || isMasked(value)) {
        return false;
      }
      var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
      return pattern.test(toSource(value));
    }
    __name(baseIsNative, "baseIsNative");
    module.exports = baseIsNative;
  }
});

// node_modules/lodash/_getValue.js
var require_getValue = __commonJS({
  "node_modules/lodash/_getValue.js"(exports, module) {
    function getValue2(object, key) {
      return object == null ? void 0 : object[key];
    }
    __name(getValue2, "getValue");
    module.exports = getValue2;
  }
});

// node_modules/lodash/_getNative.js
var require_getNative = __commonJS({
  "node_modules/lodash/_getNative.js"(exports, module) {
    var baseIsNative = require_baseIsNative();
    var getValue2 = require_getValue();
    function getNative(object, key) {
      var value = getValue2(object, key);
      return baseIsNative(value) ? value : void 0;
    }
    __name(getNative, "getNative");
    module.exports = getNative;
  }
});

// node_modules/lodash/_nativeCreate.js
var require_nativeCreate = __commonJS({
  "node_modules/lodash/_nativeCreate.js"(exports, module) {
    var getNative = require_getNative();
    var nativeCreate = getNative(Object, "create");
    module.exports = nativeCreate;
  }
});

// node_modules/lodash/_hashClear.js
var require_hashClear = __commonJS({
  "node_modules/lodash/_hashClear.js"(exports, module) {
    var nativeCreate = require_nativeCreate();
    function hashClear() {
      this.__data__ = nativeCreate ? nativeCreate(null) : {};
      this.size = 0;
    }
    __name(hashClear, "hashClear");
    module.exports = hashClear;
  }
});

// node_modules/lodash/_hashDelete.js
var require_hashDelete = __commonJS({
  "node_modules/lodash/_hashDelete.js"(exports, module) {
    function hashDelete(key) {
      var result = this.has(key) && delete this.__data__[key];
      this.size -= result ? 1 : 0;
      return result;
    }
    __name(hashDelete, "hashDelete");
    module.exports = hashDelete;
  }
});

// node_modules/lodash/_hashGet.js
var require_hashGet = __commonJS({
  "node_modules/lodash/_hashGet.js"(exports, module) {
    var nativeCreate = require_nativeCreate();
    var HASH_UNDEFINED = "__lodash_hash_undefined__";
    var objectProto = Object.prototype;
    var hasOwnProperty = objectProto.hasOwnProperty;
    function hashGet(key) {
      var data = this.__data__;
      if (nativeCreate) {
        var result = data[key];
        return result === HASH_UNDEFINED ? void 0 : result;
      }
      return hasOwnProperty.call(data, key) ? data[key] : void 0;
    }
    __name(hashGet, "hashGet");
    module.exports = hashGet;
  }
});

// node_modules/lodash/_hashHas.js
var require_hashHas = __commonJS({
  "node_modules/lodash/_hashHas.js"(exports, module) {
    var nativeCreate = require_nativeCreate();
    var objectProto = Object.prototype;
    var hasOwnProperty = objectProto.hasOwnProperty;
    function hashHas(key) {
      var data = this.__data__;
      return nativeCreate ? data[key] !== void 0 : hasOwnProperty.call(data, key);
    }
    __name(hashHas, "hashHas");
    module.exports = hashHas;
  }
});

// node_modules/lodash/_hashSet.js
var require_hashSet = __commonJS({
  "node_modules/lodash/_hashSet.js"(exports, module) {
    var nativeCreate = require_nativeCreate();
    var HASH_UNDEFINED = "__lodash_hash_undefined__";
    function hashSet(key, value) {
      var data = this.__data__;
      this.size += this.has(key) ? 0 : 1;
      data[key] = nativeCreate && value === void 0 ? HASH_UNDEFINED : value;
      return this;
    }
    __name(hashSet, "hashSet");
    module.exports = hashSet;
  }
});

// node_modules/lodash/_Hash.js
var require_Hash = __commonJS({
  "node_modules/lodash/_Hash.js"(exports, module) {
    var hashClear = require_hashClear();
    var hashDelete = require_hashDelete();
    var hashGet = require_hashGet();
    var hashHas = require_hashHas();
    var hashSet = require_hashSet();
    function Hash(entries) {
      var index = -1, length = entries == null ? 0 : entries.length;
      this.clear();
      while (++index < length) {
        var entry = entries[index];
        this.set(entry[0], entry[1]);
      }
    }
    __name(Hash, "Hash");
    Hash.prototype.clear = hashClear;
    Hash.prototype["delete"] = hashDelete;
    Hash.prototype.get = hashGet;
    Hash.prototype.has = hashHas;
    Hash.prototype.set = hashSet;
    module.exports = Hash;
  }
});

// node_modules/lodash/_listCacheClear.js
var require_listCacheClear = __commonJS({
  "node_modules/lodash/_listCacheClear.js"(exports, module) {
    function listCacheClear() {
      this.__data__ = [];
      this.size = 0;
    }
    __name(listCacheClear, "listCacheClear");
    module.exports = listCacheClear;
  }
});

// node_modules/lodash/eq.js
var require_eq = __commonJS({
  "node_modules/lodash/eq.js"(exports, module) {
    function eq(value, other) {
      return value === other || value !== value && other !== other;
    }
    __name(eq, "eq");
    module.exports = eq;
  }
});

// node_modules/lodash/_assocIndexOf.js
var require_assocIndexOf = __commonJS({
  "node_modules/lodash/_assocIndexOf.js"(exports, module) {
    var eq = require_eq();
    function assocIndexOf(array, key) {
      var length = array.length;
      while (length--) {
        if (eq(array[length][0], key)) {
          return length;
        }
      }
      return -1;
    }
    __name(assocIndexOf, "assocIndexOf");
    module.exports = assocIndexOf;
  }
});

// node_modules/lodash/_listCacheDelete.js
var require_listCacheDelete = __commonJS({
  "node_modules/lodash/_listCacheDelete.js"(exports, module) {
    var assocIndexOf = require_assocIndexOf();
    var arrayProto = Array.prototype;
    var splice = arrayProto.splice;
    function listCacheDelete(key) {
      var data = this.__data__, index = assocIndexOf(data, key);
      if (index < 0) {
        return false;
      }
      var lastIndex = data.length - 1;
      if (index == lastIndex) {
        data.pop();
      } else {
        splice.call(data, index, 1);
      }
      --this.size;
      return true;
    }
    __name(listCacheDelete, "listCacheDelete");
    module.exports = listCacheDelete;
  }
});

// node_modules/lodash/_listCacheGet.js
var require_listCacheGet = __commonJS({
  "node_modules/lodash/_listCacheGet.js"(exports, module) {
    var assocIndexOf = require_assocIndexOf();
    function listCacheGet(key) {
      var data = this.__data__, index = assocIndexOf(data, key);
      return index < 0 ? void 0 : data[index][1];
    }
    __name(listCacheGet, "listCacheGet");
    module.exports = listCacheGet;
  }
});

// node_modules/lodash/_listCacheHas.js
var require_listCacheHas = __commonJS({
  "node_modules/lodash/_listCacheHas.js"(exports, module) {
    var assocIndexOf = require_assocIndexOf();
    function listCacheHas(key) {
      return assocIndexOf(this.__data__, key) > -1;
    }
    __name(listCacheHas, "listCacheHas");
    module.exports = listCacheHas;
  }
});

// node_modules/lodash/_listCacheSet.js
var require_listCacheSet = __commonJS({
  "node_modules/lodash/_listCacheSet.js"(exports, module) {
    var assocIndexOf = require_assocIndexOf();
    function listCacheSet(key, value) {
      var data = this.__data__, index = assocIndexOf(data, key);
      if (index < 0) {
        ++this.size;
        data.push([key, value]);
      } else {
        data[index][1] = value;
      }
      return this;
    }
    __name(listCacheSet, "listCacheSet");
    module.exports = listCacheSet;
  }
});

// node_modules/lodash/_ListCache.js
var require_ListCache = __commonJS({
  "node_modules/lodash/_ListCache.js"(exports, module) {
    var listCacheClear = require_listCacheClear();
    var listCacheDelete = require_listCacheDelete();
    var listCacheGet = require_listCacheGet();
    var listCacheHas = require_listCacheHas();
    var listCacheSet = require_listCacheSet();
    function ListCache(entries) {
      var index = -1, length = entries == null ? 0 : entries.length;
      this.clear();
      while (++index < length) {
        var entry = entries[index];
        this.set(entry[0], entry[1]);
      }
    }
    __name(ListCache, "ListCache");
    ListCache.prototype.clear = listCacheClear;
    ListCache.prototype["delete"] = listCacheDelete;
    ListCache.prototype.get = listCacheGet;
    ListCache.prototype.has = listCacheHas;
    ListCache.prototype.set = listCacheSet;
    module.exports = ListCache;
  }
});

// node_modules/lodash/_Map.js
var require_Map = __commonJS({
  "node_modules/lodash/_Map.js"(exports, module) {
    var getNative = require_getNative();
    var root = require_root();
    var Map2 = getNative(root, "Map");
    module.exports = Map2;
  }
});

// node_modules/lodash/_mapCacheClear.js
var require_mapCacheClear = __commonJS({
  "node_modules/lodash/_mapCacheClear.js"(exports, module) {
    var Hash = require_Hash();
    var ListCache = require_ListCache();
    var Map2 = require_Map();
    function mapCacheClear() {
      this.size = 0;
      this.__data__ = {
        "hash": new Hash(),
        "map": new (Map2 || ListCache)(),
        "string": new Hash()
      };
    }
    __name(mapCacheClear, "mapCacheClear");
    module.exports = mapCacheClear;
  }
});

// node_modules/lodash/_isKeyable.js
var require_isKeyable = __commonJS({
  "node_modules/lodash/_isKeyable.js"(exports, module) {
    function isKeyable(value) {
      var type = typeof value;
      return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
    }
    __name(isKeyable, "isKeyable");
    module.exports = isKeyable;
  }
});

// node_modules/lodash/_getMapData.js
var require_getMapData = __commonJS({
  "node_modules/lodash/_getMapData.js"(exports, module) {
    var isKeyable = require_isKeyable();
    function getMapData(map, key) {
      var data = map.__data__;
      return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
    }
    __name(getMapData, "getMapData");
    module.exports = getMapData;
  }
});

// node_modules/lodash/_mapCacheDelete.js
var require_mapCacheDelete = __commonJS({
  "node_modules/lodash/_mapCacheDelete.js"(exports, module) {
    var getMapData = require_getMapData();
    function mapCacheDelete(key) {
      var result = getMapData(this, key)["delete"](key);
      this.size -= result ? 1 : 0;
      return result;
    }
    __name(mapCacheDelete, "mapCacheDelete");
    module.exports = mapCacheDelete;
  }
});

// node_modules/lodash/_mapCacheGet.js
var require_mapCacheGet = __commonJS({
  "node_modules/lodash/_mapCacheGet.js"(exports, module) {
    var getMapData = require_getMapData();
    function mapCacheGet(key) {
      return getMapData(this, key).get(key);
    }
    __name(mapCacheGet, "mapCacheGet");
    module.exports = mapCacheGet;
  }
});

// node_modules/lodash/_mapCacheHas.js
var require_mapCacheHas = __commonJS({
  "node_modules/lodash/_mapCacheHas.js"(exports, module) {
    var getMapData = require_getMapData();
    function mapCacheHas(key) {
      return getMapData(this, key).has(key);
    }
    __name(mapCacheHas, "mapCacheHas");
    module.exports = mapCacheHas;
  }
});

// node_modules/lodash/_mapCacheSet.js
var require_mapCacheSet = __commonJS({
  "node_modules/lodash/_mapCacheSet.js"(exports, module) {
    var getMapData = require_getMapData();
    function mapCacheSet(key, value) {
      var data = getMapData(this, key), size = data.size;
      data.set(key, value);
      this.size += data.size == size ? 0 : 1;
      return this;
    }
    __name(mapCacheSet, "mapCacheSet");
    module.exports = mapCacheSet;
  }
});

// node_modules/lodash/_MapCache.js
var require_MapCache = __commonJS({
  "node_modules/lodash/_MapCache.js"(exports, module) {
    var mapCacheClear = require_mapCacheClear();
    var mapCacheDelete = require_mapCacheDelete();
    var mapCacheGet = require_mapCacheGet();
    var mapCacheHas = require_mapCacheHas();
    var mapCacheSet = require_mapCacheSet();
    function MapCache(entries) {
      var index = -1, length = entries == null ? 0 : entries.length;
      this.clear();
      while (++index < length) {
        var entry = entries[index];
        this.set(entry[0], entry[1]);
      }
    }
    __name(MapCache, "MapCache");
    MapCache.prototype.clear = mapCacheClear;
    MapCache.prototype["delete"] = mapCacheDelete;
    MapCache.prototype.get = mapCacheGet;
    MapCache.prototype.has = mapCacheHas;
    MapCache.prototype.set = mapCacheSet;
    module.exports = MapCache;
  }
});

// node_modules/lodash/memoize.js
var require_memoize = __commonJS({
  "node_modules/lodash/memoize.js"(exports, module) {
    var MapCache = require_MapCache();
    var FUNC_ERROR_TEXT = "Expected a function";
    function memoize(func, resolver) {
      if (typeof func != "function" || resolver != null && typeof resolver != "function") {
        throw new TypeError(FUNC_ERROR_TEXT);
      }
      var memoized = /* @__PURE__ */ __name(function() {
        var args = arguments, key = resolver ? resolver.apply(this, args) : args[0], cache = memoized.cache;
        if (cache.has(key)) {
          return cache.get(key);
        }
        var result = func.apply(this, args);
        memoized.cache = cache.set(key, result) || cache;
        return result;
      }, "memoized");
      memoized.cache = new (memoize.Cache || MapCache)();
      return memoized;
    }
    __name(memoize, "memoize");
    memoize.Cache = MapCache;
    module.exports = memoize;
  }
});

// node_modules/lodash/_memoizeCapped.js
var require_memoizeCapped = __commonJS({
  "node_modules/lodash/_memoizeCapped.js"(exports, module) {
    var memoize = require_memoize();
    var MAX_MEMOIZE_SIZE = 500;
    function memoizeCapped(func) {
      var result = memoize(func, function(key) {
        if (cache.size === MAX_MEMOIZE_SIZE) {
          cache.clear();
        }
        return key;
      });
      var cache = result.cache;
      return result;
    }
    __name(memoizeCapped, "memoizeCapped");
    module.exports = memoizeCapped;
  }
});

// node_modules/lodash/_stringToPath.js
var require_stringToPath = __commonJS({
  "node_modules/lodash/_stringToPath.js"(exports, module) {
    var memoizeCapped = require_memoizeCapped();
    var rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
    var reEscapeChar = /\\(\\)?/g;
    var stringToPath = memoizeCapped(function(string) {
      var result = [];
      if (string.charCodeAt(0) === 46) {
        result.push("");
      }
      string.replace(rePropName, function(match, number, quote2, subString) {
        result.push(quote2 ? subString.replace(reEscapeChar, "$1") : number || match);
      });
      return result;
    });
    module.exports = stringToPath;
  }
});

// node_modules/lodash/_arrayMap.js
var require_arrayMap = __commonJS({
  "node_modules/lodash/_arrayMap.js"(exports, module) {
    function arrayMap(array, iteratee) {
      var index = -1, length = array == null ? 0 : array.length, result = Array(length);
      while (++index < length) {
        result[index] = iteratee(array[index], index, array);
      }
      return result;
    }
    __name(arrayMap, "arrayMap");
    module.exports = arrayMap;
  }
});

// node_modules/lodash/_baseToString.js
var require_baseToString = __commonJS({
  "node_modules/lodash/_baseToString.js"(exports, module) {
    var Symbol2 = require_Symbol();
    var arrayMap = require_arrayMap();
    var isArray = require_isArray();
    var isSymbol = require_isSymbol();
    var INFINITY = 1 / 0;
    var symbolProto = Symbol2 ? Symbol2.prototype : void 0;
    var symbolToString = symbolProto ? symbolProto.toString : void 0;
    function baseToString(value) {
      if (typeof value == "string") {
        return value;
      }
      if (isArray(value)) {
        return arrayMap(value, baseToString) + "";
      }
      if (isSymbol(value)) {
        return symbolToString ? symbolToString.call(value) : "";
      }
      var result = value + "";
      return result == "0" && 1 / value == -INFINITY ? "-0" : result;
    }
    __name(baseToString, "baseToString");
    module.exports = baseToString;
  }
});

// node_modules/lodash/toString.js
var require_toString = __commonJS({
  "node_modules/lodash/toString.js"(exports, module) {
    var baseToString = require_baseToString();
    function toString(value) {
      return value == null ? "" : baseToString(value);
    }
    __name(toString, "toString");
    module.exports = toString;
  }
});

// node_modules/lodash/_castPath.js
var require_castPath = __commonJS({
  "node_modules/lodash/_castPath.js"(exports, module) {
    var isArray = require_isArray();
    var isKey = require_isKey();
    var stringToPath = require_stringToPath();
    var toString = require_toString();
    function castPath(value, object) {
      if (isArray(value)) {
        return value;
      }
      return isKey(value, object) ? [value] : stringToPath(toString(value));
    }
    __name(castPath, "castPath");
    module.exports = castPath;
  }
});

// node_modules/lodash/_toKey.js
var require_toKey = __commonJS({
  "node_modules/lodash/_toKey.js"(exports, module) {
    var isSymbol = require_isSymbol();
    var INFINITY = 1 / 0;
    function toKey(value) {
      if (typeof value == "string" || isSymbol(value)) {
        return value;
      }
      var result = value + "";
      return result == "0" && 1 / value == -INFINITY ? "-0" : result;
    }
    __name(toKey, "toKey");
    module.exports = toKey;
  }
});

// node_modules/lodash/_baseGet.js
var require_baseGet = __commonJS({
  "node_modules/lodash/_baseGet.js"(exports, module) {
    var castPath = require_castPath();
    var toKey = require_toKey();
    function baseGet(object, path) {
      path = castPath(path, object);
      var index = 0, length = path.length;
      while (object != null && index < length) {
        object = object[toKey(path[index++])];
      }
      return index && index == length ? object : void 0;
    }
    __name(baseGet, "baseGet");
    module.exports = baseGet;
  }
});

// node_modules/lodash/get.js
var require_get = __commonJS({
  "node_modules/lodash/get.js"(exports, module) {
    var baseGet = require_baseGet();
    function get2(object, path, defaultValue) {
      var result = object == null ? void 0 : baseGet(object, path);
      return result === void 0 ? defaultValue : result;
    }
    __name(get2, "get");
    module.exports = get2;
  }
});

// node_modules/fast-deep-equal/es6/index.js
var require_es6 = __commonJS({
  "node_modules/fast-deep-equal/es6/index.js"(exports, module) {
    "use strict";
    module.exports = /* @__PURE__ */ __name(function equal2(a3, b2) {
      if (a3 === b2) return true;
      if (a3 && b2 && typeof a3 == "object" && typeof b2 == "object") {
        if (a3.constructor !== b2.constructor) return false;
        var length, i3, keys;
        if (Array.isArray(a3)) {
          length = a3.length;
          if (length != b2.length) return false;
          for (i3 = length; i3-- !== 0; )
            if (!equal2(a3[i3], b2[i3])) return false;
          return true;
        }
        if (a3 instanceof Map && b2 instanceof Map) {
          if (a3.size !== b2.size) return false;
          for (i3 of a3.entries())
            if (!b2.has(i3[0])) return false;
          for (i3 of a3.entries())
            if (!equal2(i3[1], b2.get(i3[0]))) return false;
          return true;
        }
        if (a3 instanceof Set && b2 instanceof Set) {
          if (a3.size !== b2.size) return false;
          for (i3 of a3.entries())
            if (!b2.has(i3[0])) return false;
          return true;
        }
        if (ArrayBuffer.isView(a3) && ArrayBuffer.isView(b2)) {
          length = a3.length;
          if (length != b2.length) return false;
          for (i3 = length; i3-- !== 0; )
            if (a3[i3] !== b2[i3]) return false;
          return true;
        }
        if (a3.constructor === RegExp) return a3.source === b2.source && a3.flags === b2.flags;
        if (a3.valueOf !== Object.prototype.valueOf) return a3.valueOf() === b2.valueOf();
        if (a3.toString !== Object.prototype.toString) return a3.toString() === b2.toString();
        keys = Object.keys(a3);
        length = keys.length;
        if (length !== Object.keys(b2).length) return false;
        for (i3 = length; i3-- !== 0; )
          if (!Object.prototype.hasOwnProperty.call(b2, keys[i3])) return false;
        for (i3 = length; i3-- !== 0; ) {
          var key = keys[i3];
          if (!equal2(a3[key], b2[key])) return false;
        }
        return true;
      }
      return a3 !== a3 && b2 !== b2;
    }, "equal");
  }
});

// node_modules/lodash/_setCacheAdd.js
var require_setCacheAdd = __commonJS({
  "node_modules/lodash/_setCacheAdd.js"(exports, module) {
    var HASH_UNDEFINED = "__lodash_hash_undefined__";
    function setCacheAdd(value) {
      this.__data__.set(value, HASH_UNDEFINED);
      return this;
    }
    __name(setCacheAdd, "setCacheAdd");
    module.exports = setCacheAdd;
  }
});

// node_modules/lodash/_setCacheHas.js
var require_setCacheHas = __commonJS({
  "node_modules/lodash/_setCacheHas.js"(exports, module) {
    function setCacheHas(value) {
      return this.__data__.has(value);
    }
    __name(setCacheHas, "setCacheHas");
    module.exports = setCacheHas;
  }
});

// node_modules/lodash/_SetCache.js
var require_SetCache = __commonJS({
  "node_modules/lodash/_SetCache.js"(exports, module) {
    var MapCache = require_MapCache();
    var setCacheAdd = require_setCacheAdd();
    var setCacheHas = require_setCacheHas();
    function SetCache(values) {
      var index = -1, length = values == null ? 0 : values.length;
      this.__data__ = new MapCache();
      while (++index < length) {
        this.add(values[index]);
      }
    }
    __name(SetCache, "SetCache");
    SetCache.prototype.add = SetCache.prototype.push = setCacheAdd;
    SetCache.prototype.has = setCacheHas;
    module.exports = SetCache;
  }
});

// node_modules/lodash/_baseFindIndex.js
var require_baseFindIndex = __commonJS({
  "node_modules/lodash/_baseFindIndex.js"(exports, module) {
    function baseFindIndex(array, predicate, fromIndex, fromRight) {
      var length = array.length, index = fromIndex + (fromRight ? 1 : -1);
      while (fromRight ? index-- : ++index < length) {
        if (predicate(array[index], index, array)) {
          return index;
        }
      }
      return -1;
    }
    __name(baseFindIndex, "baseFindIndex");
    module.exports = baseFindIndex;
  }
});

// node_modules/lodash/_baseIsNaN.js
var require_baseIsNaN = __commonJS({
  "node_modules/lodash/_baseIsNaN.js"(exports, module) {
    function baseIsNaN(value) {
      return value !== value;
    }
    __name(baseIsNaN, "baseIsNaN");
    module.exports = baseIsNaN;
  }
});

// node_modules/lodash/_strictIndexOf.js
var require_strictIndexOf = __commonJS({
  "node_modules/lodash/_strictIndexOf.js"(exports, module) {
    function strictIndexOf(array, value, fromIndex) {
      var index = fromIndex - 1, length = array.length;
      while (++index < length) {
        if (array[index] === value) {
          return index;
        }
      }
      return -1;
    }
    __name(strictIndexOf, "strictIndexOf");
    module.exports = strictIndexOf;
  }
});

// node_modules/lodash/_baseIndexOf.js
var require_baseIndexOf = __commonJS({
  "node_modules/lodash/_baseIndexOf.js"(exports, module) {
    var baseFindIndex = require_baseFindIndex();
    var baseIsNaN = require_baseIsNaN();
    var strictIndexOf = require_strictIndexOf();
    function baseIndexOf(array, value, fromIndex) {
      return value === value ? strictIndexOf(array, value, fromIndex) : baseFindIndex(array, baseIsNaN, fromIndex);
    }
    __name(baseIndexOf, "baseIndexOf");
    module.exports = baseIndexOf;
  }
});

// node_modules/lodash/_arrayIncludes.js
var require_arrayIncludes = __commonJS({
  "node_modules/lodash/_arrayIncludes.js"(exports, module) {
    var baseIndexOf = require_baseIndexOf();
    function arrayIncludes(array, value) {
      var length = array == null ? 0 : array.length;
      return !!length && baseIndexOf(array, value, 0) > -1;
    }
    __name(arrayIncludes, "arrayIncludes");
    module.exports = arrayIncludes;
  }
});

// node_modules/lodash/_arrayIncludesWith.js
var require_arrayIncludesWith = __commonJS({
  "node_modules/lodash/_arrayIncludesWith.js"(exports, module) {
    function arrayIncludesWith(array, value, comparator) {
      var index = -1, length = array == null ? 0 : array.length;
      while (++index < length) {
        if (comparator(value, array[index])) {
          return true;
        }
      }
      return false;
    }
    __name(arrayIncludesWith, "arrayIncludesWith");
    module.exports = arrayIncludesWith;
  }
});

// node_modules/lodash/_cacheHas.js
var require_cacheHas = __commonJS({
  "node_modules/lodash/_cacheHas.js"(exports, module) {
    function cacheHas(cache, key) {
      return cache.has(key);
    }
    __name(cacheHas, "cacheHas");
    module.exports = cacheHas;
  }
});

// node_modules/lodash/_Set.js
var require_Set = __commonJS({
  "node_modules/lodash/_Set.js"(exports, module) {
    var getNative = require_getNative();
    var root = require_root();
    var Set2 = getNative(root, "Set");
    module.exports = Set2;
  }
});

// node_modules/lodash/noop.js
var require_noop = __commonJS({
  "node_modules/lodash/noop.js"(exports, module) {
    function noop() {
    }
    __name(noop, "noop");
    module.exports = noop;
  }
});

// node_modules/lodash/_setToArray.js
var require_setToArray = __commonJS({
  "node_modules/lodash/_setToArray.js"(exports, module) {
    function setToArray(set2) {
      var index = -1, result = Array(set2.size);
      set2.forEach(function(value) {
        result[++index] = value;
      });
      return result;
    }
    __name(setToArray, "setToArray");
    module.exports = setToArray;
  }
});

// node_modules/lodash/_createSet.js
var require_createSet = __commonJS({
  "node_modules/lodash/_createSet.js"(exports, module) {
    var Set2 = require_Set();
    var noop = require_noop();
    var setToArray = require_setToArray();
    var INFINITY = 1 / 0;
    var createSet = !(Set2 && 1 / setToArray(new Set2([, -0]))[1] == INFINITY) ? noop : function(values) {
      return new Set2(values);
    };
    module.exports = createSet;
  }
});

// node_modules/lodash/_baseUniq.js
var require_baseUniq = __commonJS({
  "node_modules/lodash/_baseUniq.js"(exports, module) {
    var SetCache = require_SetCache();
    var arrayIncludes = require_arrayIncludes();
    var arrayIncludesWith = require_arrayIncludesWith();
    var cacheHas = require_cacheHas();
    var createSet = require_createSet();
    var setToArray = require_setToArray();
    var LARGE_ARRAY_SIZE = 200;
    function baseUniq(array, iteratee, comparator) {
      var index = -1, includes = arrayIncludes, length = array.length, isCommon = true, result = [], seen = result;
      if (comparator) {
        isCommon = false;
        includes = arrayIncludesWith;
      } else if (length >= LARGE_ARRAY_SIZE) {
        var set2 = iteratee ? null : createSet(array);
        if (set2) {
          return setToArray(set2);
        }
        isCommon = false;
        includes = cacheHas;
        seen = new SetCache();
      } else {
        seen = iteratee ? [] : result;
      }
      outer:
        while (++index < length) {
          var value = array[index], computed = iteratee ? iteratee(value) : value;
          value = comparator || value !== 0 ? value : 0;
          if (isCommon && computed === computed) {
            var seenIndex = seen.length;
            while (seenIndex--) {
              if (seen[seenIndex] === computed) {
                continue outer;
              }
            }
            if (iteratee) {
              seen.push(computed);
            }
            result.push(value);
          } else if (!includes(seen, computed, comparator)) {
            if (seen !== result) {
              seen.push(computed);
            }
            result.push(value);
          }
        }
      return result;
    }
    __name(baseUniq, "baseUniq");
    module.exports = baseUniq;
  }
});

// node_modules/lodash/uniqWith.js
var require_uniqWith = __commonJS({
  "node_modules/lodash/uniqWith.js"(exports, module) {
    var baseUniq = require_baseUniq();
    function uniqWith2(array, comparator) {
      comparator = typeof comparator == "function" ? comparator : void 0;
      return array && array.length ? baseUniq(array, void 0, comparator) : [];
    }
    __name(uniqWith2, "uniqWith");
    module.exports = uniqWith2;
  }
});

// node_modules/@sapphire/shapeshift/dist/esm/index.mjs
function i() {
  throw new Error("setTimeout has not been defined");
}
function u() {
  throw new Error("clearTimeout has not been defined");
}
function c(e3) {
  if (t === setTimeout)
    return setTimeout(e3, 0);
  if ((t === i || !t) && setTimeout)
    return t = setTimeout, setTimeout(e3, 0);
  try {
    return t(e3, 0);
  } catch (n3) {
    try {
      return t.call(null, e3, 0);
    } catch (n4) {
      return t.call(this || r, e3, 0);
    }
  }
}
function h() {
  f && l && (f = false, l.length ? s = l.concat(s) : a = -1, s.length && d());
}
function d() {
  if (!f) {
    var e3 = c(h);
    f = true;
    for (var t3 = s.length; t3; ) {
      for (l = s, s = []; ++a < t3; )
        l && l[a].run();
      a = -1, t3 = s.length;
    }
    l = null, f = false, (function(e4) {
      if (n === clearTimeout)
        return clearTimeout(e4);
      if ((n === u || !n) && clearTimeout)
        return n = clearTimeout, clearTimeout(e4);
      try {
        n(e4);
      } catch (t4) {
        try {
          return n.call(null, e4);
        } catch (t5) {
          return n.call(this || r, e4);
        }
      }
    })(e3);
  }
}
function m(e3, t3) {
  (this || r).fun = e3, (this || r).array = t3;
}
function p() {
}
function c$1(e3) {
  return e3.call.bind(e3);
}
function O(e3, t3) {
  if ("object" != typeof e3)
    return false;
  try {
    return t3(e3), true;
  } catch (e4) {
    return false;
  }
}
function S(e3) {
  return l$1 && y ? void 0 !== b(e3) : B(e3) || k(e3) || E(e3) || D(e3) || U(e3) || P(e3) || x(e3) || I(e3) || M(e3) || z(e3) || F(e3);
}
function B(e3) {
  return l$1 && y ? "Uint8Array" === b(e3) : "[object Uint8Array]" === m2(e3) || u$1(e3) && void 0 !== e3.buffer;
}
function k(e3) {
  return l$1 && y ? "Uint8ClampedArray" === b(e3) : "[object Uint8ClampedArray]" === m2(e3);
}
function E(e3) {
  return l$1 && y ? "Uint16Array" === b(e3) : "[object Uint16Array]" === m2(e3);
}
function D(e3) {
  return l$1 && y ? "Uint32Array" === b(e3) : "[object Uint32Array]" === m2(e3);
}
function U(e3) {
  return l$1 && y ? "Int8Array" === b(e3) : "[object Int8Array]" === m2(e3);
}
function P(e3) {
  return l$1 && y ? "Int16Array" === b(e3) : "[object Int16Array]" === m2(e3);
}
function x(e3) {
  return l$1 && y ? "Int32Array" === b(e3) : "[object Int32Array]" === m2(e3);
}
function I(e3) {
  return l$1 && y ? "Float32Array" === b(e3) : "[object Float32Array]" === m2(e3);
}
function M(e3) {
  return l$1 && y ? "Float64Array" === b(e3) : "[object Float64Array]" === m2(e3);
}
function z(e3) {
  return l$1 && y ? "BigInt64Array" === b(e3) : "[object BigInt64Array]" === m2(e3);
}
function F(e3) {
  return l$1 && y ? "BigUint64Array" === b(e3) : "[object BigUint64Array]" === m2(e3);
}
function T2(e3) {
  return "[object Map]" === m2(e3);
}
function N(e3) {
  return "[object Set]" === m2(e3);
}
function W(e3) {
  return "[object WeakMap]" === m2(e3);
}
function $(e3) {
  return "[object WeakSet]" === m2(e3);
}
function C(e3) {
  return "[object ArrayBuffer]" === m2(e3);
}
function V(e3) {
  return "undefined" != typeof ArrayBuffer && (C.working ? C(e3) : e3 instanceof ArrayBuffer);
}
function G(e3) {
  return "[object DataView]" === m2(e3);
}
function R(e3) {
  return "undefined" != typeof DataView && (G.working ? G(e3) : e3 instanceof DataView);
}
function J(e3) {
  return "[object SharedArrayBuffer]" === m2(e3);
}
function _(e3) {
  return "undefined" != typeof SharedArrayBuffer && (J.working ? J(e3) : e3 instanceof SharedArrayBuffer);
}
function H(e3) {
  return O(e3, h2);
}
function Z(e3) {
  return O(e3, j);
}
function q(e3) {
  return O(e3, A);
}
function K(e3) {
  return s2 && O(e3, w);
}
function L(e3) {
  return p2 && O(e3, v);
}
function oe(e3, t3) {
  var r3 = { seen: [], stylize: fe };
  return arguments.length >= 3 && (r3.depth = arguments[2]), arguments.length >= 4 && (r3.colors = arguments[3]), ye(t3) ? r3.showHidden = t3 : t3 && X._extend(r3, t3), be(r3.showHidden) && (r3.showHidden = false), be(r3.depth) && (r3.depth = 2), be(r3.colors) && (r3.colors = false), be(r3.customInspect) && (r3.customInspect = true), r3.colors && (r3.stylize = ue), ae(r3, e3, r3.depth);
}
function ue(e3, t3) {
  var r3 = oe.styles[t3];
  return r3 ? "\x1B[" + oe.colors[r3][0] + "m" + e3 + "\x1B[" + oe.colors[r3][1] + "m" : e3;
}
function fe(e3, t3) {
  return e3;
}
function ae(e3, t3, r3) {
  if (e3.customInspect && t3 && we(t3.inspect) && t3.inspect !== X.inspect && (!t3.constructor || t3.constructor.prototype !== t3)) {
    var n3 = t3.inspect(r3, e3);
    return ge(n3) || (n3 = ae(e3, n3, r3)), n3;
  }
  var i3 = (function(e4, t4) {
    if (be(t4))
      return e4.stylize("undefined", "undefined");
    if (ge(t4)) {
      var r4 = "'" + JSON.stringify(t4).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
      return e4.stylize(r4, "string");
    }
    if (de(t4))
      return e4.stylize("" + t4, "number");
    if (ye(t4))
      return e4.stylize("" + t4, "boolean");
    if (le(t4))
      return e4.stylize("null", "null");
  })(e3, t3);
  if (i3)
    return i3;
  var o3 = Object.keys(t3), u3 = (function(e4) {
    var t4 = {};
    return e4.forEach(function(e5, r4) {
      t4[e5] = true;
    }), t4;
  })(o3);
  if (e3.showHidden && (o3 = Object.getOwnPropertyNames(t3)), Ae(t3) && (o3.indexOf("message") >= 0 || o3.indexOf("description") >= 0))
    return ce(t3);
  if (0 === o3.length) {
    if (we(t3)) {
      var f3 = t3.name ? ": " + t3.name : "";
      return e3.stylize("[Function" + f3 + "]", "special");
    }
    if (me(t3))
      return e3.stylize(RegExp.prototype.toString.call(t3), "regexp");
    if (je(t3))
      return e3.stylize(Date.prototype.toString.call(t3), "date");
    if (Ae(t3))
      return ce(t3);
  }
  var a3, c3 = "", s4 = false, p3 = ["{", "}"];
  (pe(t3) && (s4 = true, p3 = ["[", "]"]), we(t3)) && (c3 = " [Function" + (t3.name ? ": " + t3.name : "") + "]");
  return me(t3) && (c3 = " " + RegExp.prototype.toString.call(t3)), je(t3) && (c3 = " " + Date.prototype.toUTCString.call(t3)), Ae(t3) && (c3 = " " + ce(t3)), 0 !== o3.length || s4 && 0 != t3.length ? r3 < 0 ? me(t3) ? e3.stylize(RegExp.prototype.toString.call(t3), "regexp") : e3.stylize("[Object]", "special") : (e3.seen.push(t3), a3 = s4 ? (function(e4, t4, r4, n4, i4) {
    for (var o4 = [], u4 = 0, f4 = t4.length; u4 < f4; ++u4)
      ke(t4, String(u4)) ? o4.push(se(e4, t4, r4, n4, String(u4), true)) : o4.push("");
    return i4.forEach(function(i5) {
      i5.match(/^\d+$/) || o4.push(se(e4, t4, r4, n4, i5, true));
    }), o4;
  })(e3, t3, r3, u3, o3) : o3.map(function(n4) {
    return se(e3, t3, r3, u3, n4, s4);
  }), e3.seen.pop(), (function(e4, t4, r4) {
    var n4 = 0;
    if (e4.reduce(function(e5, t5) {
      return n4++, t5.indexOf("\n") >= 0 && n4++, e5 + t5.replace(/\u001b\[\d\d?m/g, "").length + 1;
    }, 0) > 60)
      return r4[0] + ("" === t4 ? "" : t4 + "\n ") + " " + e4.join(",\n  ") + " " + r4[1];
    return r4[0] + t4 + " " + e4.join(", ") + " " + r4[1];
  })(a3, c3, p3)) : p3[0] + c3 + p3[1];
}
function ce(e3) {
  return "[" + Error.prototype.toString.call(e3) + "]";
}
function se(e3, t3, r3, n3, i3, o3) {
  var u3, f3, a3;
  if ((a3 = Object.getOwnPropertyDescriptor(t3, i3) || { value: t3[i3] }).get ? f3 = a3.set ? e3.stylize("[Getter/Setter]", "special") : e3.stylize("[Getter]", "special") : a3.set && (f3 = e3.stylize("[Setter]", "special")), ke(n3, i3) || (u3 = "[" + i3 + "]"), f3 || (e3.seen.indexOf(a3.value) < 0 ? (f3 = le(r3) ? ae(e3, a3.value, null) : ae(e3, a3.value, r3 - 1)).indexOf("\n") > -1 && (f3 = o3 ? f3.split("\n").map(function(e4) {
    return "  " + e4;
  }).join("\n").substr(2) : "\n" + f3.split("\n").map(function(e4) {
    return "   " + e4;
  }).join("\n")) : f3 = e3.stylize("[Circular]", "special")), be(u3)) {
    if (o3 && i3.match(/^\d+$/))
      return f3;
    (u3 = JSON.stringify("" + i3)).match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (u3 = u3.substr(1, u3.length - 2), u3 = e3.stylize(u3, "name")) : (u3 = u3.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'"), u3 = e3.stylize(u3, "string"));
  }
  return u3 + ": " + f3;
}
function pe(e3) {
  return Array.isArray(e3);
}
function ye(e3) {
  return "boolean" == typeof e3;
}
function le(e3) {
  return null === e3;
}
function de(e3) {
  return "number" == typeof e3;
}
function ge(e3) {
  return "string" == typeof e3;
}
function be(e3) {
  return void 0 === e3;
}
function me(e3) {
  return he(e3) && "[object RegExp]" === ve(e3);
}
function he(e3) {
  return "object" == typeof e3 && null !== e3;
}
function je(e3) {
  return he(e3) && "[object Date]" === ve(e3);
}
function Ae(e3) {
  return he(e3) && ("[object Error]" === ve(e3) || e3 instanceof Error);
}
function we(e3) {
  return "function" == typeof e3;
}
function ve(e3) {
  return Object.prototype.toString.call(e3);
}
function Oe(e3) {
  return e3 < 10 ? "0" + e3.toString(10) : e3.toString(10);
}
function Be() {
  var e3 = /* @__PURE__ */ new Date(), t3 = [Oe(e3.getHours()), Oe(e3.getMinutes()), Oe(e3.getSeconds())].join(":");
  return [e3.getDate(), Se[e3.getMonth()], t3].join(" ");
}
function ke(e3, t3) {
  return Object.prototype.hasOwnProperty.call(e3, t3);
}
function De(e3, t3) {
  if (!e3) {
    var r3 = new Error("Promise was rejected with a falsy value");
    r3.reason = e3, e3 = r3;
  }
  return t3(e3);
}
function whenConstraint(key, options, validator, validatorOptions) {
  return {
    run(input, parent) {
      if (!parent) {
        return Result.err(
          new ExpectedConstraintError(
            "s.object(T.when)",
            validatorOptions?.message ?? "Validator has no parent",
            parent,
            "Validator to have a parent"
          )
        );
      }
      const isKeyArray = Array.isArray(key);
      const value = isKeyArray ? key.map((k2) => (0, import_get.default)(parent, k2)) : (0, import_get.default)(parent, key);
      const predicate = resolveBooleanIs(options, value, isKeyArray) ? options.then : options.otherwise;
      if (predicate) {
        return predicate(validator).run(input);
      }
      return Result.ok(input);
    }
  };
}
function resolveBooleanIs(options, value, isKeyArray) {
  if (options.is === void 0) {
    return isKeyArray ? !value.some((val) => !val) : Boolean(value);
  }
  if (typeof options.is === "function") {
    return options.is(value);
  }
  return value === options.is;
}
function setGlobalValidationEnabled(enabled) {
  validationEnabled = enabled;
}
function getGlobalValidationEnabled() {
  return validationEnabled;
}
function getValue(valueOrFn) {
  return typeof valueOrFn === "function" ? valueOrFn() : valueOrFn;
}
function isUnique(input) {
  if (input.length < 2)
    return true;
  const uniqueArray2 = (0, import_uniqWith.default)(input, import_es6.default);
  return uniqueArray2.length === input.length;
}
function lessThan(a3, b2) {
  return a3 < b2;
}
function lessThanOrEqual(a3, b2) {
  return a3 <= b2;
}
function greaterThan(a3, b2) {
  return a3 > b2;
}
function greaterThanOrEqual(a3, b2) {
  return a3 >= b2;
}
function equal(a3, b2) {
  return a3 === b2;
}
function notEqual(a3, b2) {
  return a3 !== b2;
}
function arrayLengthComparator(comparator, name, expected, length, options) {
  return {
    run(input) {
      return comparator(input.length, length) ? Result.ok(input) : Result.err(new ExpectedConstraintError(name, options?.message ?? "Invalid Array length", input, expected));
    }
  };
}
function arrayLengthLessThan(value, options) {
  const expected = `expected.length < ${value}`;
  return arrayLengthComparator(lessThan, "s.array(T).lengthLessThan()", expected, value, options);
}
function arrayLengthLessThanOrEqual(value, options) {
  const expected = `expected.length <= ${value}`;
  return arrayLengthComparator(lessThanOrEqual, "s.array(T).lengthLessThanOrEqual()", expected, value, options);
}
function arrayLengthGreaterThan(value, options) {
  const expected = `expected.length > ${value}`;
  return arrayLengthComparator(greaterThan, "s.array(T).lengthGreaterThan()", expected, value, options);
}
function arrayLengthGreaterThanOrEqual(value, options) {
  const expected = `expected.length >= ${value}`;
  return arrayLengthComparator(greaterThanOrEqual, "s.array(T).lengthGreaterThanOrEqual()", expected, value, options);
}
function arrayLengthEqual(value, options) {
  const expected = `expected.length === ${value}`;
  return arrayLengthComparator(equal, "s.array(T).lengthEqual()", expected, value, options);
}
function arrayLengthNotEqual(value, options) {
  const expected = `expected.length !== ${value}`;
  return arrayLengthComparator(notEqual, "s.array(T).lengthNotEqual()", expected, value, options);
}
function arrayLengthRange(start, endBefore, options) {
  const expected = `expected.length >= ${start} && expected.length < ${endBefore}`;
  return {
    run(input) {
      return input.length >= start && input.length < endBefore ? Result.ok(input) : Result.err(new ExpectedConstraintError("s.array(T).lengthRange()", options?.message ?? "Invalid Array length", input, expected));
    }
  };
}
function arrayLengthRangeInclusive(start, end, options) {
  const expected = `expected.length >= ${start} && expected.length <= ${end}`;
  return {
    run(input) {
      return input.length >= start && input.length <= end ? Result.ok(input) : Result.err(
        new ExpectedConstraintError("s.array(T).lengthRangeInclusive()", options?.message ?? "Invalid Array length", input, expected)
      );
    }
  };
}
function arrayLengthRangeExclusive(startAfter, endBefore, options) {
  const expected = `expected.length > ${startAfter} && expected.length < ${endBefore}`;
  return {
    run(input) {
      return input.length > startAfter && input.length < endBefore ? Result.ok(input) : Result.err(
        new ExpectedConstraintError("s.array(T).lengthRangeExclusive()", options?.message ?? "Invalid Array length", input, expected)
      );
    }
  };
}
function uniqueArray(options) {
  return {
    run(input) {
      return isUnique(input) ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.array(T).unique()",
          options?.message ?? "Array values are not unique",
          input,
          "Expected all values to be unique"
        )
      );
    }
  };
}
function bigintComparator(comparator, name, expected, number, options) {
  return {
    run(input) {
      return comparator(input, number) ? Result.ok(input) : Result.err(new ExpectedConstraintError(name, options?.message ?? "Invalid bigint value", input, expected));
    }
  };
}
function bigintLessThan(value, options) {
  const expected = `expected < ${value}n`;
  return bigintComparator(lessThan, "s.bigint().lessThan()", expected, value, options);
}
function bigintLessThanOrEqual(value, options) {
  const expected = `expected <= ${value}n`;
  return bigintComparator(lessThanOrEqual, "s.bigint().lessThanOrEqual()", expected, value, options);
}
function bigintGreaterThan(value, options) {
  const expected = `expected > ${value}n`;
  return bigintComparator(greaterThan, "s.bigint().greaterThan()", expected, value, options);
}
function bigintGreaterThanOrEqual(value, options) {
  const expected = `expected >= ${value}n`;
  return bigintComparator(greaterThanOrEqual, "s.bigint().greaterThanOrEqual()", expected, value, options);
}
function bigintEqual(value, options) {
  const expected = `expected === ${value}n`;
  return bigintComparator(equal, "s.bigint().equal()", expected, value, options);
}
function bigintNotEqual(value, options) {
  const expected = `expected !== ${value}n`;
  return bigintComparator(notEqual, "s.bigint().notEqual()", expected, value, options);
}
function bigintDivisibleBy(divider, options) {
  const expected = `expected % ${divider}n === 0n`;
  return {
    run(input) {
      return input % divider === 0n ? Result.ok(input) : Result.err(new ExpectedConstraintError("s.bigint().divisibleBy()", options?.message ?? "BigInt is not divisible", input, expected));
    }
  };
}
function booleanTrue(options) {
  return {
    run(input) {
      return input ? Result.ok(input) : Result.err(new ExpectedConstraintError("s.boolean().true()", options?.message ?? "Invalid boolean value", input, "true"));
    }
  };
}
function booleanFalse(options) {
  return {
    run(input) {
      return input ? Result.err(new ExpectedConstraintError("s.boolean().false()", options?.message ?? "Invalid boolean value", input, "false")) : Result.ok(input);
    }
  };
}
function dateComparator(comparator, name, expected, number, options) {
  return {
    run(input) {
      return comparator(input.getTime(), number) ? Result.ok(input) : Result.err(new ExpectedConstraintError(name, options?.message ?? "Invalid Date value", input, expected));
    }
  };
}
function dateLessThan(value, options) {
  const expected = `expected < ${value.toISOString()}`;
  return dateComparator(lessThan, "s.date().lessThan()", expected, value.getTime(), options);
}
function dateLessThanOrEqual(value, options) {
  const expected = `expected <= ${value.toISOString()}`;
  return dateComparator(lessThanOrEqual, "s.date().lessThanOrEqual()", expected, value.getTime(), options);
}
function dateGreaterThan(value, options) {
  const expected = `expected > ${value.toISOString()}`;
  return dateComparator(greaterThan, "s.date().greaterThan()", expected, value.getTime(), options);
}
function dateGreaterThanOrEqual(value, options) {
  const expected = `expected >= ${value.toISOString()}`;
  return dateComparator(greaterThanOrEqual, "s.date().greaterThanOrEqual()", expected, value.getTime(), options);
}
function dateEqual(value, options) {
  const expected = `expected === ${value.toISOString()}`;
  return dateComparator(equal, "s.date().equal()", expected, value.getTime(), options);
}
function dateNotEqual(value, options) {
  const expected = `expected !== ${value.toISOString()}`;
  return dateComparator(notEqual, "s.date().notEqual()", expected, value.getTime(), options);
}
function dateInvalid(options) {
  return {
    run(input) {
      return Number.isNaN(input.getTime()) ? Result.ok(input) : Result.err(new ExpectedConstraintError("s.date().invalid()", options?.message ?? "Invalid Date value", input, "expected === NaN"));
    }
  };
}
function dateValid(options) {
  return {
    run(input) {
      return Number.isNaN(input.getTime()) ? Result.err(new ExpectedConstraintError("s.date().valid()", options?.message ?? "Invalid Date value", input, "expected !== NaN")) : Result.ok(input);
    }
  };
}
function numberComparator(comparator, name, expected, number, options) {
  return {
    run(input) {
      return comparator(input, number) ? Result.ok(input) : Result.err(new ExpectedConstraintError(name, options?.message ?? "Invalid number value", input, expected));
    }
  };
}
function numberLessThan(value, options) {
  const expected = `expected < ${value}`;
  return numberComparator(lessThan, "s.number().lessThan()", expected, value, options);
}
function numberLessThanOrEqual(value, options) {
  const expected = `expected <= ${value}`;
  return numberComparator(lessThanOrEqual, "s.number().lessThanOrEqual()", expected, value, options);
}
function numberGreaterThan(value, options) {
  const expected = `expected > ${value}`;
  return numberComparator(greaterThan, "s.number().greaterThan()", expected, value, options);
}
function numberGreaterThanOrEqual(value, options) {
  const expected = `expected >= ${value}`;
  return numberComparator(greaterThanOrEqual, "s.number().greaterThanOrEqual()", expected, value, options);
}
function numberEqual(value, options) {
  const expected = `expected === ${value}`;
  return numberComparator(equal, "s.number().equal()", expected, value, options);
}
function numberNotEqual(value, options) {
  const expected = `expected !== ${value}`;
  return numberComparator(notEqual, "s.number().notEqual()", expected, value, options);
}
function numberInt(options) {
  return {
    run(input) {
      return Number.isInteger(input) ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.number().int()",
          options?.message ?? "Given value is not an integer",
          input,
          "Number.isInteger(expected) to be true"
        )
      );
    }
  };
}
function numberSafeInt(options) {
  return {
    run(input) {
      return Number.isSafeInteger(input) ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.number().safeInt()",
          options?.message ?? "Given value is not a safe integer",
          input,
          "Number.isSafeInteger(expected) to be true"
        )
      );
    }
  };
}
function numberFinite(options) {
  return {
    run(input) {
      return Number.isFinite(input) ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.number().finite()",
          options?.message ?? "Given value is not finite",
          input,
          "Number.isFinite(expected) to be true"
        )
      );
    }
  };
}
function numberNaN(options) {
  return {
    run(input) {
      return Number.isNaN(input) ? Result.ok(input) : Result.err(
        new ExpectedConstraintError("s.number().equal(NaN)", options?.message ?? "Invalid number value", input, "expected === NaN")
      );
    }
  };
}
function numberNotNaN(options) {
  return {
    run(input) {
      return Number.isNaN(input) ? Result.err(
        new ExpectedConstraintError("s.number().notEqual(NaN)", options?.message ?? "Invalid number value", input, "expected !== NaN")
      ) : Result.ok(input);
    }
  };
}
function numberDivisibleBy(divider, options) {
  const expected = `expected % ${divider} === 0`;
  return {
    run(input) {
      return input % divider === 0 ? Result.ok(input) : Result.err(new ExpectedConstraintError("s.number().divisibleBy()", options?.message ?? "Number is not divisible", input, expected));
    }
  };
}
function validateEmail(email2) {
  if (!email2)
    return false;
  const atIndex = email2.indexOf("@");
  if (atIndex === -1)
    return false;
  if (atIndex > 64)
    return false;
  const domainIndex = atIndex + 1;
  if (email2.includes("@", domainIndex))
    return false;
  if (email2.length - domainIndex > 255)
    return false;
  let dotIndex = email2.indexOf(".", domainIndex);
  if (dotIndex === -1)
    return false;
  let lastDotIndex = domainIndex;
  do {
    if (dotIndex - lastDotIndex > 63)
      return false;
    lastDotIndex = dotIndex + 1;
  } while ((dotIndex = email2.indexOf(".", lastDotIndex)) !== -1);
  if (email2.length - lastDotIndex > 63)
    return false;
  return accountRegex.test(email2.slice(0, atIndex)) && validateEmailDomain(email2.slice(domainIndex));
}
function validateEmailDomain(domain) {
  try {
    return new URL(`http://${domain}`).hostname === domain;
  } catch {
    return false;
  }
}
function isIPv4(s4) {
  return IPv4Reg.test(s4);
}
function isIPv6(s4) {
  return IPv6Reg.test(s4);
}
function isIP(s4) {
  if (isIPv4(s4))
    return 4;
  if (isIPv6(s4))
    return 6;
  return 0;
}
function validatePhoneNumber(input) {
  return phoneNumberRegex.test(input);
}
function combinedErrorFn(...fns) {
  switch (fns.length) {
    case 0:
      return () => null;
    case 1:
      return fns[0];
    case 2: {
      const [fn0, fn1] = fns;
      return (...params) => fn0(...params) || fn1(...params);
    }
    default: {
      return (...params) => {
        for (const fn of fns) {
          const result = fn(...params);
          if (result)
            return result;
        }
        return null;
      };
    }
  }
}
function createUrlValidators(options, validatorOptions) {
  const fns = [];
  if (options?.allowedProtocols?.length)
    fns.push(allowedProtocolsFn(options.allowedProtocols, validatorOptions));
  if (options?.allowedDomains?.length)
    fns.push(allowedDomainsFn(options.allowedDomains, validatorOptions));
  return combinedErrorFn(...fns);
}
function allowedProtocolsFn(allowedProtocols, options) {
  return (input, url) => allowedProtocols.includes(url.protocol) ? null : new MultiplePossibilitiesConstraintError("s.string().url()", options?.message ?? "Invalid URL protocol", input, allowedProtocols);
}
function allowedDomainsFn(allowedDomains, options) {
  return (input, url) => allowedDomains.includes(url.hostname) ? null : new MultiplePossibilitiesConstraintError("s.string().url()", options?.message ?? "Invalid URL domain", input, allowedDomains);
}
function stringLengthComparator(comparator, name, expected, length, options) {
  return {
    run(input) {
      return comparator(input.length, length) ? Result.ok(input) : Result.err(new ExpectedConstraintError(name, options?.message ?? "Invalid string length", input, expected));
    }
  };
}
function stringLengthLessThan(length, options) {
  const expected = `expected.length < ${length}`;
  return stringLengthComparator(lessThan, "s.string().lengthLessThan()", expected, length, options);
}
function stringLengthLessThanOrEqual(length, options) {
  const expected = `expected.length <= ${length}`;
  return stringLengthComparator(lessThanOrEqual, "s.string().lengthLessThanOrEqual()", expected, length, options);
}
function stringLengthGreaterThan(length, options) {
  const expected = `expected.length > ${length}`;
  return stringLengthComparator(greaterThan, "s.string().lengthGreaterThan()", expected, length, options);
}
function stringLengthGreaterThanOrEqual(length, options) {
  const expected = `expected.length >= ${length}`;
  return stringLengthComparator(greaterThanOrEqual, "s.string().lengthGreaterThanOrEqual()", expected, length, options);
}
function stringLengthEqual(length, options) {
  const expected = `expected.length === ${length}`;
  return stringLengthComparator(equal, "s.string().lengthEqual()", expected, length, options);
}
function stringLengthNotEqual(length, options) {
  const expected = `expected.length !== ${length}`;
  return stringLengthComparator(notEqual, "s.string().lengthNotEqual()", expected, length, options);
}
function stringEmail(options) {
  return {
    run(input) {
      return validateEmail(input) ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.string().email()",
          options?.message ?? "Invalid email address",
          input,
          "expected to be an email address"
        )
      );
    }
  };
}
function stringRegexValidator(type, expected, regex, options) {
  return {
    run(input) {
      return regex.test(input) ? Result.ok(input) : Result.err(new ExpectedConstraintError(type, options?.message ?? "Invalid string format", input, expected));
    }
  };
}
function stringUrl(options, validatorOptions) {
  const validatorFn = createUrlValidators(options, validatorOptions);
  return {
    run(input) {
      let url;
      try {
        url = new URL(input);
      } catch {
        return Result.err(
          new ExpectedConstraintError("s.string().url()", validatorOptions?.message ?? "Invalid URL", input, "expected to match a URL")
        );
      }
      const validatorFnResult = validatorFn(input, url);
      if (validatorFnResult === null)
        return Result.ok(input);
      return Result.err(validatorFnResult);
    }
  };
}
function stringIp(version, options) {
  const ipVersion = version ? `v${version}` : "";
  const validatorFn = version === 4 ? isIPv4 : version === 6 ? isIPv6 : isIP;
  const name = `s.string().ip${ipVersion}()`;
  const message = `Invalid IP${ipVersion} address`;
  const expected = `expected to be an IP${ipVersion} address`;
  return {
    run(input) {
      return validatorFn(input) ? Result.ok(input) : Result.err(new ExpectedConstraintError(name, options?.message ?? message, input, expected));
    }
  };
}
function stringRegex(regex, options) {
  return stringRegexValidator("s.string().regex()", `expected ${regex}.test(expected) to be true`, regex, options);
}
function stringUuid({ version = 4, nullable = false } = {}, options) {
  version ?? (version = "1-5");
  const regex = new RegExp(
    `^(?:[0-9A-F]{8}-[0-9A-F]{4}-[${version}][0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}${nullable ? "|00000000-0000-0000-0000-000000000000" : ""})$`,
    "i"
  );
  const expected = `expected to match UUID${typeof version === "number" ? `v${version}` : ` in range of ${version}`}`;
  return stringRegexValidator("s.string().uuid()", expected, regex, options);
}
function stringDate(options) {
  return {
    run(input) {
      const time2 = Date.parse(input);
      return Number.isNaN(time2) ? Result.err(
        new ExpectedConstraintError(
          "s.string().date()",
          options?.message ?? "Invalid date string",
          input,
          "expected to be a valid date string (in the ISO 8601 or ECMA-262 format)"
        )
      ) : Result.ok(input);
    }
  };
}
function stringPhone(options) {
  return {
    run(input) {
      return validatePhoneNumber(input) ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.string().phone()",
          options?.message ?? "Invalid phone number",
          input,
          "expected to be a phone number"
        )
      );
    }
  };
}
function typedArrayByteLengthComparator(comparator, name, expected, length, options) {
  return {
    run(input) {
      return comparator(input.byteLength, length) ? Result.ok(input) : Result.err(new ExpectedConstraintError(name, options?.message ?? "Invalid Typed Array byte length", input, expected));
    }
  };
}
function typedArrayByteLengthLessThan(value, options) {
  const expected = `expected.byteLength < ${value}`;
  return typedArrayByteLengthComparator(lessThan, "s.typedArray(T).byteLengthLessThan()", expected, value, options);
}
function typedArrayByteLengthLessThanOrEqual(value, options) {
  const expected = `expected.byteLength <= ${value}`;
  return typedArrayByteLengthComparator(lessThanOrEqual, "s.typedArray(T).byteLengthLessThanOrEqual()", expected, value, options);
}
function typedArrayByteLengthGreaterThan(value, options) {
  const expected = `expected.byteLength > ${value}`;
  return typedArrayByteLengthComparator(greaterThan, "s.typedArray(T).byteLengthGreaterThan()", expected, value, options);
}
function typedArrayByteLengthGreaterThanOrEqual(value, options) {
  const expected = `expected.byteLength >= ${value}`;
  return typedArrayByteLengthComparator(greaterThanOrEqual, "s.typedArray(T).byteLengthGreaterThanOrEqual()", expected, value, options);
}
function typedArrayByteLengthEqual(value, options) {
  const expected = `expected.byteLength === ${value}`;
  return typedArrayByteLengthComparator(equal, "s.typedArray(T).byteLengthEqual()", expected, value, options);
}
function typedArrayByteLengthNotEqual(value, options) {
  const expected = `expected.byteLength !== ${value}`;
  return typedArrayByteLengthComparator(notEqual, "s.typedArray(T).byteLengthNotEqual()", expected, value, options);
}
function typedArrayByteLengthRange(start, endBefore, options) {
  const expected = `expected.byteLength >= ${start} && expected.byteLength < ${endBefore}`;
  return {
    run(input) {
      return input.byteLength >= start && input.byteLength < endBefore ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.typedArray(T).byteLengthRange()",
          options?.message ?? "Invalid Typed Array byte length",
          input,
          expected
        )
      );
    }
  };
}
function typedArrayByteLengthRangeInclusive(start, end, options) {
  const expected = `expected.byteLength >= ${start} && expected.byteLength <= ${end}`;
  return {
    run(input) {
      return input.byteLength >= start && input.byteLength <= end ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.typedArray(T).byteLengthRangeInclusive()",
          options?.message ?? "Invalid Typed Array byte length",
          input,
          expected
        )
      );
    }
  };
}
function typedArrayByteLengthRangeExclusive(startAfter, endBefore, options) {
  const expected = `expected.byteLength > ${startAfter} && expected.byteLength < ${endBefore}`;
  return {
    run(input) {
      return input.byteLength > startAfter && input.byteLength < endBefore ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.typedArray(T).byteLengthRangeExclusive()",
          options?.message ?? "Invalid Typed Array byte length",
          input,
          expected
        )
      );
    }
  };
}
function typedArrayLengthComparator(comparator, name, expected, length, options) {
  return {
    run(input) {
      return comparator(input.length, length) ? Result.ok(input) : Result.err(new ExpectedConstraintError(name, options?.message ?? "Invalid Typed Array length", input, expected));
    }
  };
}
function typedArrayLengthLessThan(value, options) {
  const expected = `expected.length < ${value}`;
  return typedArrayLengthComparator(lessThan, "s.typedArray(T).lengthLessThan()", expected, value, options);
}
function typedArrayLengthLessThanOrEqual(value, options) {
  const expected = `expected.length <= ${value}`;
  return typedArrayLengthComparator(lessThanOrEqual, "s.typedArray(T).lengthLessThanOrEqual()", expected, value, options);
}
function typedArrayLengthGreaterThan(value, options) {
  const expected = `expected.length > ${value}`;
  return typedArrayLengthComparator(greaterThan, "s.typedArray(T).lengthGreaterThan()", expected, value, options);
}
function typedArrayLengthGreaterThanOrEqual(value, options) {
  const expected = `expected.length >= ${value}`;
  return typedArrayLengthComparator(greaterThanOrEqual, "s.typedArray(T).lengthGreaterThanOrEqual()", expected, value, options);
}
function typedArrayLengthEqual(value, options) {
  const expected = `expected.length === ${value}`;
  return typedArrayLengthComparator(equal, "s.typedArray(T).lengthEqual()", expected, value, options);
}
function typedArrayLengthNotEqual(value, options) {
  const expected = `expected.length !== ${value}`;
  return typedArrayLengthComparator(notEqual, "s.typedArray(T).lengthNotEqual()", expected, value, options);
}
function typedArrayLengthRange(start, endBefore, options) {
  const expected = `expected.length >= ${start} && expected.length < ${endBefore}`;
  return {
    run(input) {
      return input.length >= start && input.length < endBefore ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.typedArray(T).lengthRange()",
          options?.message ?? "Invalid Typed Array length",
          input,
          expected
        )
      );
    }
  };
}
function typedArrayLengthRangeInclusive(start, end, options) {
  const expected = `expected.length >= ${start} && expected.length <= ${end}`;
  return {
    run(input) {
      return input.length >= start && input.length <= end ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.typedArray(T).lengthRangeInclusive()",
          options?.message ?? "Invalid Typed Array length",
          input,
          expected
        )
      );
    }
  };
}
function typedArrayLengthRangeExclusive(startAfter, endBefore, options) {
  const expected = `expected.length > ${startAfter} && expected.length < ${endBefore}`;
  return {
    run(input) {
      return input.length > startAfter && input.length < endBefore ? Result.ok(input) : Result.err(
        new ExpectedConstraintError(
          "s.typedArray(T).lengthRangeExclusive()",
          options?.message ?? "Invalid Typed Array length",
          input,
          expected
        )
      );
    }
  };
}
var import_get, import_es6, import_uniqWith, __defProp2, __name2, e, t, n, r, o, l, s, f, a, T, t2, e2, o2, n2, r2, l2, t$1, o$1, n$1, e$1, r$1, c2, u2, i2, t$2, i$1, o$2, u$1, f2, a2, s2, p2, y, l$1, d2, g, b, m2, h2, j, A, w, v, Q, X, Y, ee, te, re, ne, ie, Se, Ee, inspect2, customInspectSymbol, customInspectSymbolStackLess, _BaseError, BaseError, _BaseConstraintError, BaseConstraintError, _ExpectedConstraintError, ExpectedConstraintError, _Result, Result, validationEnabled, _BaseValidator, BaseValidator, _CombinedPropertyError, CombinedPropertyError, _ValidationError, ValidationError, _ArrayValidator, ArrayValidator, _BigIntValidator, BigIntValidator, _BooleanValidator, BooleanValidator, _DateValidator, DateValidator, _ExpectedValidationError, ExpectedValidationError, _InstanceValidator, InstanceValidator, _LiteralValidator, LiteralValidator, _NeverValidator, NeverValidator, _NullishValidator, NullishValidator, _NumberValidator, NumberValidator, _MissingPropertyError, MissingPropertyError, _UnknownPropertyError, UnknownPropertyError, _DefaultValidator, DefaultValidator, _CombinedError, CombinedError, _UnionValidator, UnionValidator, _ObjectValidator, ObjectValidator, _PassthroughValidator, PassthroughValidator, _RecordValidator, RecordValidator, _SetValidator, SetValidator, accountRegex, v4Seg, v4Str, IPv4Reg, v6Seg, IPv6Reg, phoneNumberRegex, _MultiplePossibilitiesConstraintError, MultiplePossibilitiesConstraintError, _StringValidator, StringValidator, _TupleValidator, TupleValidator, _MapValidator, MapValidator, _LazyValidator, LazyValidator, _UnknownEnumValueError, UnknownEnumValueError, _NativeEnumValidator, NativeEnumValidator, vowels, aOrAn, TypedArrays, _TypedArrayValidator, TypedArrayValidator, _Shapes, Shapes, s3;
var init_esm = __esm({
  "node_modules/@sapphire/shapeshift/dist/esm/index.mjs"() {
    import_get = __toESM(require_get(), 1);
    import_es6 = __toESM(require_es6(), 1);
    import_uniqWith = __toESM(require_uniqWith(), 1);
    __defProp2 = Object.defineProperty;
    __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
    r = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : globalThis;
    o = e = {};
    __name(i, "i");
    __name2(i, "i");
    __name(u, "u");
    __name2(u, "u");
    __name(c, "c");
    __name2(c, "c");
    !(function() {
      try {
        t = "function" == typeof setTimeout ? setTimeout : i;
      } catch (e3) {
        t = i;
      }
      try {
        n = "function" == typeof clearTimeout ? clearTimeout : u;
      } catch (e3) {
        n = u;
      }
    })();
    s = [];
    f = false;
    a = -1;
    __name(h, "h");
    __name2(h, "h");
    __name(d, "d");
    __name2(d, "d");
    __name(m, "m");
    __name2(m, "m");
    __name(p, "p");
    __name2(p, "p");
    o.nextTick = function(e3) {
      var t3 = new Array(arguments.length - 1);
      if (arguments.length > 1)
        for (var n3 = 1; n3 < arguments.length; n3++)
          t3[n3 - 1] = arguments[n3];
      s.push(new m(e3, t3)), 1 !== s.length || f || c(d);
    }, m.prototype.run = function() {
      (this || r).fun.apply(null, (this || r).array);
    }, o.title = "browser", o.browser = true, o.env = {}, o.argv = [], o.version = "", o.versions = {}, o.on = p, o.addListener = p, o.once = p, o.off = p, o.removeListener = p, o.removeAllListeners = p, o.emit = p, o.prependListener = p, o.prependOnceListener = p, o.listeners = function(e3) {
      return [];
    }, o.binding = function(e3) {
      throw new Error("process.binding is not supported");
    }, o.cwd = function() {
      return "/";
    }, o.chdir = function(e3) {
      throw new Error("process.chdir is not supported");
    }, o.umask = function() {
      return 0;
    };
    T = e;
    T.addListener;
    T.argv;
    T.binding;
    T.browser;
    T.chdir;
    T.cwd;
    T.emit;
    T.env;
    T.listeners;
    T.nextTick;
    T.off;
    T.on;
    T.once;
    T.prependListener;
    T.prependOnceListener;
    T.removeAllListeners;
    T.removeListener;
    T.title;
    T.umask;
    T.version;
    T.versions;
    t2 = "function" == typeof Symbol && "symbol" == typeof Symbol.toStringTag;
    e2 = Object.prototype.toString;
    o2 = /* @__PURE__ */ __name2(function(o3) {
      return !(t2 && o3 && "object" == typeof o3 && Symbol.toStringTag in o3) && "[object Arguments]" === e2.call(o3);
    }, "o");
    n2 = /* @__PURE__ */ __name2(function(t3) {
      return !!o2(t3) || null !== t3 && "object" == typeof t3 && "number" == typeof t3.length && t3.length >= 0 && "[object Array]" !== e2.call(t3) && "[object Function]" === e2.call(t3.callee);
    }, "n");
    r2 = (function() {
      return o2(arguments);
    })();
    o2.isLegacyArguments = n2;
    l2 = r2 ? o2 : n2;
    t$1 = Object.prototype.toString;
    o$1 = Function.prototype.toString;
    n$1 = /^\s*(?:function)?\*/;
    e$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.toStringTag;
    r$1 = Object.getPrototypeOf;
    c2 = (function() {
      if (!e$1)
        return false;
      try {
        return Function("return function*() {}")();
      } catch (t3) {
      }
    })();
    u2 = c2 ? r$1(c2) : {};
    i2 = /* @__PURE__ */ __name2(function(c3) {
      return "function" == typeof c3 && (!!n$1.test(o$1.call(c3)) || (e$1 ? r$1(c3) === u2 : "[object GeneratorFunction]" === t$1.call(c3)));
    }, "i");
    t$2 = "function" == typeof Object.create ? function(t3, e3) {
      e3 && (t3.super_ = e3, t3.prototype = Object.create(e3.prototype, { constructor: { value: t3, enumerable: false, writable: true, configurable: true } }));
    } : function(t3, e3) {
      if (e3) {
        t3.super_ = e3;
        var o3 = /* @__PURE__ */ __name2(function() {
        }, "o");
        o3.prototype = e3.prototype, t3.prototype = new o3(), t3.prototype.constructor = t3;
      }
    };
    i$1 = /* @__PURE__ */ __name2(function(e3) {
      return e3 && "object" == typeof e3 && "function" == typeof e3.copy && "function" == typeof e3.fill && "function" == typeof e3.readUInt8;
    }, "i$1");
    o$2 = {};
    u$1 = i$1;
    f2 = l2;
    a2 = i2;
    __name(c$1, "c$1");
    __name2(c$1, "c$1");
    s2 = "undefined" != typeof BigInt;
    p2 = "undefined" != typeof Symbol;
    y = p2 && void 0 !== Symbol.toStringTag;
    l$1 = "undefined" != typeof Uint8Array;
    d2 = "undefined" != typeof ArrayBuffer;
    if (l$1 && y)
      g = Object.getPrototypeOf(Uint8Array.prototype), b = c$1(Object.getOwnPropertyDescriptor(g, Symbol.toStringTag).get);
    m2 = c$1(Object.prototype.toString);
    h2 = c$1(Number.prototype.valueOf);
    j = c$1(String.prototype.valueOf);
    A = c$1(Boolean.prototype.valueOf);
    if (s2)
      w = c$1(BigInt.prototype.valueOf);
    if (p2)
      v = c$1(Symbol.prototype.valueOf);
    __name(O, "O");
    __name2(O, "O");
    __name(S, "S");
    __name2(S, "S");
    __name(B, "B");
    __name2(B, "B");
    __name(k, "k");
    __name2(k, "k");
    __name(E, "E");
    __name2(E, "E");
    __name(D, "D");
    __name2(D, "D");
    __name(U, "U");
    __name2(U, "U");
    __name(P, "P");
    __name2(P, "P");
    __name(x, "x");
    __name2(x, "x");
    __name(I, "I");
    __name2(I, "I");
    __name(M, "M");
    __name2(M, "M");
    __name(z, "z");
    __name2(z, "z");
    __name(F, "F");
    __name2(F, "F");
    __name(T2, "T2");
    __name2(T2, "T");
    __name(N, "N");
    __name2(N, "N");
    __name(W, "W");
    __name2(W, "W");
    __name($, "$");
    __name2($, "$");
    __name(C, "C");
    __name2(C, "C");
    __name(V, "V");
    __name2(V, "V");
    __name(G, "G");
    __name2(G, "G");
    __name(R, "R");
    __name2(R, "R");
    __name(J, "J");
    __name2(J, "J");
    __name(_, "_");
    __name2(_, "_");
    __name(H, "H");
    __name2(H, "H");
    __name(Z, "Z");
    __name2(Z, "Z");
    __name(q, "q");
    __name2(q, "q");
    __name(K, "K");
    __name2(K, "K");
    __name(L, "L");
    __name2(L, "L");
    o$2.isArgumentsObject = f2, o$2.isGeneratorFunction = a2, o$2.isPromise = function(e3) {
      return "undefined" != typeof Promise && e3 instanceof Promise || null !== e3 && "object" == typeof e3 && "function" == typeof e3.then && "function" == typeof e3.catch;
    }, o$2.isArrayBufferView = function(e3) {
      return d2 && ArrayBuffer.isView ? ArrayBuffer.isView(e3) : S(e3) || R(e3);
    }, o$2.isTypedArray = S, o$2.isUint8Array = B, o$2.isUint8ClampedArray = k, o$2.isUint16Array = E, o$2.isUint32Array = D, o$2.isInt8Array = U, o$2.isInt16Array = P, o$2.isInt32Array = x, o$2.isFloat32Array = I, o$2.isFloat64Array = M, o$2.isBigInt64Array = z, o$2.isBigUint64Array = F, T2.working = "undefined" != typeof Map && T2(/* @__PURE__ */ new Map()), o$2.isMap = function(e3) {
      return "undefined" != typeof Map && (T2.working ? T2(e3) : e3 instanceof Map);
    }, N.working = "undefined" != typeof Set && N(/* @__PURE__ */ new Set()), o$2.isSet = function(e3) {
      return "undefined" != typeof Set && (N.working ? N(e3) : e3 instanceof Set);
    }, W.working = "undefined" != typeof WeakMap && W(/* @__PURE__ */ new WeakMap()), o$2.isWeakMap = function(e3) {
      return "undefined" != typeof WeakMap && (W.working ? W(e3) : e3 instanceof WeakMap);
    }, $.working = "undefined" != typeof WeakSet && $(/* @__PURE__ */ new WeakSet()), o$2.isWeakSet = function(e3) {
      return $(e3);
    }, C.working = "undefined" != typeof ArrayBuffer && C(new ArrayBuffer()), o$2.isArrayBuffer = V, G.working = "undefined" != typeof ArrayBuffer && "undefined" != typeof DataView && G(new DataView(new ArrayBuffer(1), 0, 1)), o$2.isDataView = R, J.working = "undefined" != typeof SharedArrayBuffer && J(new SharedArrayBuffer()), o$2.isSharedArrayBuffer = _, o$2.isAsyncFunction = function(e3) {
      return "[object AsyncFunction]" === m2(e3);
    }, o$2.isMapIterator = function(e3) {
      return "[object Map Iterator]" === m2(e3);
    }, o$2.isSetIterator = function(e3) {
      return "[object Set Iterator]" === m2(e3);
    }, o$2.isGeneratorObject = function(e3) {
      return "[object Generator]" === m2(e3);
    }, o$2.isWebAssemblyCompiledModule = function(e3) {
      return "[object WebAssembly.Module]" === m2(e3);
    }, o$2.isNumberObject = H, o$2.isStringObject = Z, o$2.isBooleanObject = q, o$2.isBigIntObject = K, o$2.isSymbolObject = L, o$2.isBoxedPrimitive = function(e3) {
      return H(e3) || Z(e3) || q(e3) || K(e3) || L(e3);
    }, o$2.isAnyArrayBuffer = function(e3) {
      return l$1 && (V(e3) || _(e3));
    }, ["isProxy", "isExternal", "isModuleNamespaceObject"].forEach(function(e3) {
      Object.defineProperty(o$2, e3, { enumerable: false, value: /* @__PURE__ */ __name(function() {
        throw new Error(e3 + " is not supported in userland");
      }, "value") });
    });
    Q = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : globalThis;
    X = {};
    Y = T;
    ee = Object.getOwnPropertyDescriptors || function(e3) {
      for (var t3 = Object.keys(e3), r3 = {}, n3 = 0; n3 < t3.length; n3++)
        r3[t3[n3]] = Object.getOwnPropertyDescriptor(e3, t3[n3]);
      return r3;
    };
    te = /%[sdj%]/g;
    X.format = function(e3) {
      if (!ge(e3)) {
        for (var t3 = [], r3 = 0; r3 < arguments.length; r3++)
          t3.push(oe(arguments[r3]));
        return t3.join(" ");
      }
      r3 = 1;
      for (var n3 = arguments, i3 = n3.length, o3 = String(e3).replace(te, function(e4) {
        if ("%%" === e4)
          return "%";
        if (r3 >= i3)
          return e4;
        switch (e4) {
          case "%s":
            return String(n3[r3++]);
          case "%d":
            return Number(n3[r3++]);
          case "%j":
            try {
              return JSON.stringify(n3[r3++]);
            } catch (e5) {
              return "[Circular]";
            }
          default:
            return e4;
        }
      }), u3 = n3[r3]; r3 < i3; u3 = n3[++r3])
        le(u3) || !he(u3) ? o3 += " " + u3 : o3 += " " + oe(u3);
      return o3;
    }, X.deprecate = function(e3, t3) {
      if (void 0 !== Y && true === Y.noDeprecation)
        return e3;
      if (void 0 === Y)
        return function() {
          return X.deprecate(e3, t3).apply(this || Q, arguments);
        };
      var r3 = false;
      return function() {
        if (!r3) {
          if (Y.throwDeprecation)
            throw new Error(t3);
          Y.traceDeprecation ? console.trace(t3) : console.error(t3), r3 = true;
        }
        return e3.apply(this || Q, arguments);
      };
    };
    re = {};
    ne = /^$/;
    if (Y.env.NODE_DEBUG) {
      ie = Y.env.NODE_DEBUG;
      ie = ie.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^").toUpperCase(), ne = new RegExp("^" + ie + "$", "i");
    }
    __name(oe, "oe");
    __name2(oe, "oe");
    __name(ue, "ue");
    __name2(ue, "ue");
    __name(fe, "fe");
    __name2(fe, "fe");
    __name(ae, "ae");
    __name2(ae, "ae");
    __name(ce, "ce");
    __name2(ce, "ce");
    __name(se, "se");
    __name2(se, "se");
    __name(pe, "pe");
    __name2(pe, "pe");
    __name(ye, "ye");
    __name2(ye, "ye");
    __name(le, "le");
    __name2(le, "le");
    __name(de, "de");
    __name2(de, "de");
    __name(ge, "ge");
    __name2(ge, "ge");
    __name(be, "be");
    __name2(be, "be");
    __name(me, "me");
    __name2(me, "me");
    __name(he, "he");
    __name2(he, "he");
    __name(je, "je");
    __name2(je, "je");
    __name(Ae, "Ae");
    __name2(Ae, "Ae");
    __name(we, "we");
    __name2(we, "we");
    __name(ve, "ve");
    __name2(ve, "ve");
    __name(Oe, "Oe");
    __name2(Oe, "Oe");
    X.debuglog = function(e3) {
      if (e3 = e3.toUpperCase(), !re[e3])
        if (ne.test(e3)) {
          var t3 = Y.pid;
          re[e3] = function() {
            var r3 = X.format.apply(X, arguments);
            console.error("%s %d: %s", e3, t3, r3);
          };
        } else
          re[e3] = function() {
          };
      return re[e3];
    }, X.inspect = oe, oe.colors = { bold: [1, 22], italic: [3, 23], underline: [4, 24], inverse: [7, 27], white: [37, 39], grey: [90, 39], black: [30, 39], blue: [34, 39], cyan: [36, 39], green: [32, 39], magenta: [35, 39], red: [31, 39], yellow: [33, 39] }, oe.styles = { special: "cyan", number: "yellow", boolean: "yellow", undefined: "grey", null: "bold", string: "green", date: "magenta", regexp: "red" }, X.types = o$2, X.isArray = pe, X.isBoolean = ye, X.isNull = le, X.isNullOrUndefined = function(e3) {
      return null == e3;
    }, X.isNumber = de, X.isString = ge, X.isSymbol = function(e3) {
      return "symbol" == typeof e3;
    }, X.isUndefined = be, X.isRegExp = me, X.types.isRegExp = me, X.isObject = he, X.isDate = je, X.types.isDate = je, X.isError = Ae, X.types.isNativeError = Ae, X.isFunction = we, X.isPrimitive = function(e3) {
      return null === e3 || "boolean" == typeof e3 || "number" == typeof e3 || "string" == typeof e3 || "symbol" == typeof e3 || void 0 === e3;
    }, X.isBuffer = i$1;
    Se = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    __name(Be, "Be");
    __name2(Be, "Be");
    __name(ke, "ke");
    __name2(ke, "ke");
    X.log = function() {
      console.log("%s - %s", Be(), X.format.apply(X, arguments));
    }, X.inherits = t$2, X._extend = function(e3, t3) {
      if (!t3 || !he(t3))
        return e3;
      for (var r3 = Object.keys(t3), n3 = r3.length; n3--; )
        e3[r3[n3]] = t3[r3[n3]];
      return e3;
    };
    Ee = "undefined" != typeof Symbol ? /* @__PURE__ */ Symbol("util.promisify.custom") : void 0;
    __name(De, "De");
    __name2(De, "De");
    X.promisify = function(e3) {
      if ("function" != typeof e3)
        throw new TypeError('The "original" argument must be of type Function');
      if (Ee && e3[Ee]) {
        var t3;
        if ("function" != typeof (t3 = e3[Ee]))
          throw new TypeError('The "util.promisify.custom" argument must be of type Function');
        return Object.defineProperty(t3, Ee, { value: t3, enumerable: false, writable: false, configurable: true }), t3;
      }
      function t3() {
        for (var t4, r3, n3 = new Promise(function(e4, n4) {
          t4 = e4, r3 = n4;
        }), i3 = [], o3 = 0; o3 < arguments.length; o3++)
          i3.push(arguments[o3]);
        i3.push(function(e4, n4) {
          e4 ? r3(e4) : t4(n4);
        });
        try {
          e3.apply(this || Q, i3);
        } catch (e4) {
          r3(e4);
        }
        return n3;
      }
      __name(t3, "t3");
      __name2(t3, "t");
      return Object.setPrototypeOf(t3, Object.getPrototypeOf(e3)), Ee && Object.defineProperty(t3, Ee, { value: t3, enumerable: false, writable: false, configurable: true }), Object.defineProperties(t3, ee(e3));
    }, X.promisify.custom = Ee, X.callbackify = function(e3) {
      if ("function" != typeof e3)
        throw new TypeError('The "original" argument must be of type Function');
      function t3() {
        for (var t4 = [], r3 = 0; r3 < arguments.length; r3++)
          t4.push(arguments[r3]);
        var n3 = t4.pop();
        if ("function" != typeof n3)
          throw new TypeError("The last argument must be of type Function");
        var i3 = this || Q, o3 = /* @__PURE__ */ __name2(function() {
          return n3.apply(i3, arguments);
        }, "o");
        e3.apply(this || Q, t4).then(function(e4) {
          Y.nextTick(o3.bind(null, null, e4));
        }, function(e4) {
          Y.nextTick(De.bind(null, e4, o3));
        });
      }
      __name(t3, "t3");
      __name2(t3, "t");
      return Object.setPrototypeOf(t3, Object.getPrototypeOf(e3)), Object.defineProperties(t3, ee(e3)), t3;
    };
    X._extend;
    X.callbackify;
    X.debuglog;
    X.deprecate;
    X.format;
    X.inherits;
    X.inspect;
    X.isArray;
    X.isBoolean;
    X.isBuffer;
    X.isDate;
    X.isError;
    X.isFunction;
    X.isNull;
    X.isNullOrUndefined;
    X.isNumber;
    X.isObject;
    X.isPrimitive;
    X.isRegExp;
    X.isString;
    X.isSymbol;
    X.isUndefined;
    X.log;
    X.promisify;
    X._extend;
    X.callbackify;
    X.debuglog;
    X.deprecate;
    X.format;
    X.inherits;
    X.inspect;
    X.isArray;
    X.isBoolean;
    X.isBuffer;
    X.isDate;
    X.isError;
    X.isFunction;
    X.isNull;
    X.isNullOrUndefined;
    X.isNumber;
    X.isObject;
    X.isPrimitive;
    X.isRegExp;
    X.isString;
    X.isSymbol;
    X.isUndefined;
    X.log;
    X.promisify;
    X.types;
    X._extend;
    X.callbackify;
    X.debuglog;
    X.deprecate;
    X.format;
    X.inherits;
    inspect2 = X.inspect;
    X.isArray;
    X.isBoolean;
    X.isBuffer;
    X.isDate;
    X.isError;
    X.isFunction;
    X.isNull;
    X.isNullOrUndefined;
    X.isNumber;
    X.isObject;
    X.isPrimitive;
    X.isRegExp;
    X.isString;
    X.isSymbol;
    X.isUndefined;
    X.log;
    X.promisify;
    X.types;
    X.TextEncoder = globalThis.TextEncoder;
    X.TextDecoder = globalThis.TextDecoder;
    customInspectSymbol = /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom");
    customInspectSymbolStackLess = /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom.stack-less");
    _BaseError = class _BaseError2 extends Error {
      static {
        __name(this, "_BaseError");
      }
      toJSON() {
        return {
          name: this.name,
          message: this.message
        };
      }
      [customInspectSymbol](depth, options) {
        return `${this[customInspectSymbolStackLess](depth, options)}
${this.stack.slice(this.stack.indexOf("\n"))}`;
      }
    };
    __name2(_BaseError, "BaseError");
    BaseError = _BaseError;
    _BaseConstraintError = class _BaseConstraintError2 extends BaseError {
      static {
        __name(this, "_BaseConstraintError");
      }
      constructor(constraint, message, given) {
        super(message);
        this.constraint = constraint;
        this.given = given;
      }
      toJSON() {
        return {
          name: this.name,
          constraint: this.constraint,
          given: this.given,
          message: this.message
        };
      }
    };
    __name2(_BaseConstraintError, "BaseConstraintError");
    BaseConstraintError = _BaseConstraintError;
    _ExpectedConstraintError = class _ExpectedConstraintError2 extends BaseConstraintError {
      static {
        __name(this, "_ExpectedConstraintError");
      }
      constructor(constraint, message, given, expected) {
        super(constraint, message, given);
        this.expected = expected;
      }
      toJSON() {
        return {
          name: this.name,
          constraint: this.constraint,
          given: this.given,
          expected: this.expected,
          message: this.message
        };
      }
      [customInspectSymbolStackLess](depth, options) {
        const constraint = options.stylize(this.constraint, "string");
        if (depth < 0) {
          return options.stylize(`[ExpectedConstraintError: ${constraint}]`, "special");
        }
        const newOptions = { ...options, depth: options.depth === null ? null : options.depth - 1 };
        const padding = `
  ${options.stylize("|", "undefined")} `;
        const given = inspect2(this.given, newOptions).replace(/\n/g, padding);
        const header = `${options.stylize("ExpectedConstraintError", "special")} > ${constraint}`;
        const message = options.stylize(this.message, "regexp");
        const expectedBlock = `
  ${options.stylize("Expected: ", "string")}${options.stylize(this.expected, "boolean")}`;
        const givenBlock = `
  ${options.stylize("Received:", "regexp")}${padding}${given}`;
        return `${header}
  ${message}
${expectedBlock}
${givenBlock}`;
      }
    };
    __name2(_ExpectedConstraintError, "ExpectedConstraintError");
    ExpectedConstraintError = _ExpectedConstraintError;
    _Result = class _Result2 {
      static {
        __name(this, "_Result");
      }
      constructor(success, value, error) {
        this.success = success;
        if (success) {
          this.value = value;
        } else {
          this.error = error;
        }
      }
      isOk() {
        return this.success;
      }
      isErr() {
        return !this.success;
      }
      unwrap() {
        if (this.isOk())
          return this.value;
        throw this.error;
      }
      static ok(value) {
        return new _Result2(true, value);
      }
      static err(error) {
        return new _Result2(false, void 0, error);
      }
    };
    __name2(_Result, "Result");
    Result = _Result;
    __name(whenConstraint, "whenConstraint");
    __name2(whenConstraint, "whenConstraint");
    __name(resolveBooleanIs, "resolveBooleanIs");
    __name2(resolveBooleanIs, "resolveBooleanIs");
    validationEnabled = true;
    __name(setGlobalValidationEnabled, "setGlobalValidationEnabled");
    __name2(setGlobalValidationEnabled, "setGlobalValidationEnabled");
    __name(getGlobalValidationEnabled, "getGlobalValidationEnabled");
    __name2(getGlobalValidationEnabled, "getGlobalValidationEnabled");
    __name(getValue, "getValue");
    __name2(getValue, "getValue");
    _BaseValidator = class _BaseValidator2 {
      static {
        __name(this, "_BaseValidator");
      }
      constructor(validatorOptions = {}, constraints = []) {
        this.constraints = [];
        this.isValidationEnabled = null;
        this.constraints = constraints;
        this.validatorOptions = validatorOptions;
      }
      setParent(parent) {
        this.parent = parent;
        return this;
      }
      optional(options = this.validatorOptions) {
        return new UnionValidator([new LiteralValidator(void 0, options), this.clone()], options);
      }
      nullable(options = this.validatorOptions) {
        return new UnionValidator([new LiteralValidator(null, options), this.clone()], options);
      }
      nullish(options = this.validatorOptions) {
        return new UnionValidator([new NullishValidator(options), this.clone()], options);
      }
      array(options = this.validatorOptions) {
        return new ArrayValidator(this.clone(), options);
      }
      set(options = this.validatorOptions) {
        return new SetValidator(this.clone(), options);
      }
      or(...predicates) {
        return new UnionValidator([this.clone(), ...predicates], this.validatorOptions);
      }
      transform(cb, options = this.validatorOptions) {
        return this.addConstraint(
          {
            run: /* @__PURE__ */ __name((input) => Result.ok(cb(input)), "run")
          },
          options
        );
      }
      reshape(cb, options = this.validatorOptions) {
        return this.addConstraint(
          {
            run: cb
          },
          options
        );
      }
      default(value, options = this.validatorOptions) {
        return new DefaultValidator(this.clone(), value, options);
      }
      when(key, options, validatorOptions) {
        return this.addConstraint(whenConstraint(key, options, this, validatorOptions));
      }
      describe(description) {
        const clone = this.clone();
        clone.description = description;
        return clone;
      }
      run(value) {
        let result = this.handle(value);
        if (result.isErr())
          return result;
        for (const constraint of this.constraints) {
          result = constraint.run(result.value, this.parent);
          if (result.isErr())
            break;
        }
        return result;
      }
      parse(value) {
        if (!this.shouldRunConstraints) {
          return this.handle(value).unwrap();
        }
        return this.constraints.reduce((v2, constraint) => constraint.run(v2).unwrap(), this.handle(value).unwrap());
      }
      is(value) {
        return this.run(value).isOk();
      }
      /**
       * Sets if the validator should also run constraints or just do basic checks.
       * @param isValidationEnabled Whether this validator should be enabled or disabled. You can pass boolean or a function returning boolean which will be called just before parsing.
       * Set to `null` to go off of the global configuration.
       */
      setValidationEnabled(isValidationEnabled2) {
        const clone = this.clone();
        clone.isValidationEnabled = isValidationEnabled2;
        return clone;
      }
      getValidationEnabled() {
        return getValue(this.isValidationEnabled);
      }
      get shouldRunConstraints() {
        return getValue(this.isValidationEnabled) ?? getGlobalValidationEnabled();
      }
      clone() {
        const clone = Reflect.construct(this.constructor, [this.validatorOptions, this.constraints]);
        clone.isValidationEnabled = this.isValidationEnabled;
        return clone;
      }
      addConstraint(constraint, validatorOptions = this.validatorOptions) {
        const clone = this.clone();
        clone.validatorOptions = validatorOptions;
        clone.constraints = clone.constraints.concat(constraint);
        return clone;
      }
    };
    __name2(_BaseValidator, "BaseValidator");
    BaseValidator = _BaseValidator;
    __name(isUnique, "isUnique");
    __name2(isUnique, "isUnique");
    __name(lessThan, "lessThan");
    __name2(lessThan, "lessThan");
    __name(lessThanOrEqual, "lessThanOrEqual");
    __name2(lessThanOrEqual, "lessThanOrEqual");
    __name(greaterThan, "greaterThan");
    __name2(greaterThan, "greaterThan");
    __name(greaterThanOrEqual, "greaterThanOrEqual");
    __name2(greaterThanOrEqual, "greaterThanOrEqual");
    __name(equal, "equal");
    __name2(equal, "equal");
    __name(notEqual, "notEqual");
    __name2(notEqual, "notEqual");
    __name(arrayLengthComparator, "arrayLengthComparator");
    __name2(arrayLengthComparator, "arrayLengthComparator");
    __name(arrayLengthLessThan, "arrayLengthLessThan");
    __name2(arrayLengthLessThan, "arrayLengthLessThan");
    __name(arrayLengthLessThanOrEqual, "arrayLengthLessThanOrEqual");
    __name2(arrayLengthLessThanOrEqual, "arrayLengthLessThanOrEqual");
    __name(arrayLengthGreaterThan, "arrayLengthGreaterThan");
    __name2(arrayLengthGreaterThan, "arrayLengthGreaterThan");
    __name(arrayLengthGreaterThanOrEqual, "arrayLengthGreaterThanOrEqual");
    __name2(arrayLengthGreaterThanOrEqual, "arrayLengthGreaterThanOrEqual");
    __name(arrayLengthEqual, "arrayLengthEqual");
    __name2(arrayLengthEqual, "arrayLengthEqual");
    __name(arrayLengthNotEqual, "arrayLengthNotEqual");
    __name2(arrayLengthNotEqual, "arrayLengthNotEqual");
    __name(arrayLengthRange, "arrayLengthRange");
    __name2(arrayLengthRange, "arrayLengthRange");
    __name(arrayLengthRangeInclusive, "arrayLengthRangeInclusive");
    __name2(arrayLengthRangeInclusive, "arrayLengthRangeInclusive");
    __name(arrayLengthRangeExclusive, "arrayLengthRangeExclusive");
    __name2(arrayLengthRangeExclusive, "arrayLengthRangeExclusive");
    __name(uniqueArray, "uniqueArray");
    __name2(uniqueArray, "uniqueArray");
    _CombinedPropertyError = class _CombinedPropertyError2 extends BaseError {
      static {
        __name(this, "_CombinedPropertyError");
      }
      constructor(errors, validatorOptions) {
        super(validatorOptions?.message ?? "Received one or more errors");
        this.errors = errors;
      }
      [customInspectSymbolStackLess](depth, options) {
        if (depth < 0) {
          return options.stylize("[CombinedPropertyError]", "special");
        }
        const newOptions = { ...options, depth: options.depth === null ? null : options.depth - 1, compact: true };
        const padding = `
  ${options.stylize("|", "undefined")} `;
        const header = `${options.stylize("CombinedPropertyError", "special")} (${options.stylize(this.errors.length.toString(), "number")})`;
        const message = options.stylize(this.message, "regexp");
        const errors = this.errors.map(([key, error]) => {
          const property = _CombinedPropertyError2.formatProperty(key, options);
          const body = error[customInspectSymbolStackLess](depth - 1, newOptions).replace(/\n/g, padding);
          return `  input${property}${padding}${body}`;
        }).join("\n\n");
        return `${header}
  ${message}

${errors}`;
      }
      static formatProperty(key, options) {
        if (typeof key === "string")
          return options.stylize(`.${key}`, "symbol");
        if (typeof key === "number")
          return `[${options.stylize(key.toString(), "number")}]`;
        return `[${options.stylize("Symbol", "symbol")}(${key.description})]`;
      }
    };
    __name2(_CombinedPropertyError, "CombinedPropertyError");
    CombinedPropertyError = _CombinedPropertyError;
    _ValidationError = class _ValidationError2 extends BaseError {
      static {
        __name(this, "_ValidationError");
      }
      constructor(validator, message, given) {
        super(message);
        this.validator = validator;
        this.given = given;
      }
      toJSON() {
        return {
          name: this.name,
          message: "Unknown validation error occurred.",
          validator: this.validator,
          given: this.given
        };
      }
      [customInspectSymbolStackLess](depth, options) {
        const validator = options.stylize(this.validator, "string");
        if (depth < 0) {
          return options.stylize(`[ValidationError: ${validator}]`, "special");
        }
        const newOptions = { ...options, depth: options.depth === null ? null : options.depth - 1, compact: true };
        const padding = `
  ${options.stylize("|", "undefined")} `;
        const given = inspect2(this.given, newOptions).replace(/\n/g, padding);
        const header = `${options.stylize("ValidationError", "special")} > ${validator}`;
        const message = options.stylize(this.message, "regexp");
        const givenBlock = `
  ${options.stylize("Received:", "regexp")}${padding}${given}`;
        return `${header}
  ${message}
${givenBlock}`;
      }
    };
    __name2(_ValidationError, "ValidationError");
    ValidationError = _ValidationError;
    _ArrayValidator = class _ArrayValidator2 extends BaseValidator {
      static {
        __name(this, "_ArrayValidator");
      }
      constructor(validator, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.validator = validator;
      }
      lengthLessThan(length, options = this.validatorOptions) {
        return this.addConstraint(arrayLengthLessThan(length, options));
      }
      lengthLessThanOrEqual(length, options = this.validatorOptions) {
        return this.addConstraint(arrayLengthLessThanOrEqual(length, options));
      }
      lengthGreaterThan(length, options = this.validatorOptions) {
        return this.addConstraint(arrayLengthGreaterThan(length, options));
      }
      lengthGreaterThanOrEqual(length, options = this.validatorOptions) {
        return this.addConstraint(arrayLengthGreaterThanOrEqual(length, options));
      }
      lengthEqual(length, options = this.validatorOptions) {
        return this.addConstraint(arrayLengthEqual(length, options));
      }
      lengthNotEqual(length, options = this.validatorOptions) {
        return this.addConstraint(arrayLengthNotEqual(length, options));
      }
      lengthRange(start, endBefore, options = this.validatorOptions) {
        return this.addConstraint(arrayLengthRange(start, endBefore, options));
      }
      lengthRangeInclusive(startAt, endAt, options = this.validatorOptions) {
        return this.addConstraint(arrayLengthRangeInclusive(startAt, endAt, options));
      }
      lengthRangeExclusive(startAfter, endBefore, options = this.validatorOptions) {
        return this.addConstraint(arrayLengthRangeExclusive(startAfter, endBefore, options));
      }
      unique(options = this.validatorOptions) {
        return this.addConstraint(uniqueArray(options));
      }
      clone() {
        return Reflect.construct(this.constructor, [this.validator, this.validatorOptions, this.constraints]);
      }
      handle(values) {
        if (!Array.isArray(values)) {
          return Result.err(new ValidationError("s.array(T)", this.validatorOptions.message ?? "Expected an array", values));
        }
        if (!this.shouldRunConstraints) {
          return Result.ok(values);
        }
        const errors = [];
        const transformed = [];
        for (let i3 = 0; i3 < values.length; i3++) {
          const result = this.validator.run(values[i3]);
          if (result.isOk())
            transformed.push(result.value);
          else
            errors.push([i3, result.error]);
        }
        return errors.length === 0 ? Result.ok(transformed) : Result.err(new CombinedPropertyError(errors, this.validatorOptions));
      }
    };
    __name2(_ArrayValidator, "ArrayValidator");
    ArrayValidator = _ArrayValidator;
    __name(bigintComparator, "bigintComparator");
    __name2(bigintComparator, "bigintComparator");
    __name(bigintLessThan, "bigintLessThan");
    __name2(bigintLessThan, "bigintLessThan");
    __name(bigintLessThanOrEqual, "bigintLessThanOrEqual");
    __name2(bigintLessThanOrEqual, "bigintLessThanOrEqual");
    __name(bigintGreaterThan, "bigintGreaterThan");
    __name2(bigintGreaterThan, "bigintGreaterThan");
    __name(bigintGreaterThanOrEqual, "bigintGreaterThanOrEqual");
    __name2(bigintGreaterThanOrEqual, "bigintGreaterThanOrEqual");
    __name(bigintEqual, "bigintEqual");
    __name2(bigintEqual, "bigintEqual");
    __name(bigintNotEqual, "bigintNotEqual");
    __name2(bigintNotEqual, "bigintNotEqual");
    __name(bigintDivisibleBy, "bigintDivisibleBy");
    __name2(bigintDivisibleBy, "bigintDivisibleBy");
    _BigIntValidator = class _BigIntValidator2 extends BaseValidator {
      static {
        __name(this, "_BigIntValidator");
      }
      lessThan(number, options = this.validatorOptions) {
        return this.addConstraint(bigintLessThan(number, options));
      }
      lessThanOrEqual(number, options = this.validatorOptions) {
        return this.addConstraint(bigintLessThanOrEqual(number, options));
      }
      greaterThan(number, options = this.validatorOptions) {
        return this.addConstraint(bigintGreaterThan(number, options));
      }
      greaterThanOrEqual(number, options = this.validatorOptions) {
        return this.addConstraint(bigintGreaterThanOrEqual(number, options));
      }
      equal(number, options = this.validatorOptions) {
        return this.addConstraint(bigintEqual(number, options));
      }
      notEqual(number, options = this.validatorOptions) {
        return this.addConstraint(bigintNotEqual(number, options));
      }
      positive(options = this.validatorOptions) {
        return this.greaterThanOrEqual(0n, options);
      }
      negative(options = this.validatorOptions) {
        return this.lessThan(0n, options);
      }
      divisibleBy(number, options = this.validatorOptions) {
        return this.addConstraint(bigintDivisibleBy(number, options));
      }
      abs(options = this.validatorOptions) {
        return this.transform((value) => value < 0 ? -value : value, options);
      }
      intN(bits, options = this.validatorOptions) {
        return this.transform((value) => BigInt.asIntN(bits, value), options);
      }
      uintN(bits, options = this.validatorOptions) {
        return this.transform((value) => BigInt.asUintN(bits, value), options);
      }
      handle(value) {
        return typeof value === "bigint" ? Result.ok(value) : Result.err(new ValidationError("s.bigint()", this.validatorOptions.message ?? "Expected a bigint primitive", value));
      }
    };
    __name2(_BigIntValidator, "BigIntValidator");
    BigIntValidator = _BigIntValidator;
    __name(booleanTrue, "booleanTrue");
    __name2(booleanTrue, "booleanTrue");
    __name(booleanFalse, "booleanFalse");
    __name2(booleanFalse, "booleanFalse");
    _BooleanValidator = class _BooleanValidator2 extends BaseValidator {
      static {
        __name(this, "_BooleanValidator");
      }
      true(options = this.validatorOptions) {
        return this.addConstraint(booleanTrue(options));
      }
      false(options = this.validatorOptions) {
        return this.addConstraint(booleanFalse(options));
      }
      equal(value, options = this.validatorOptions) {
        return value ? this.true(options) : this.false(options);
      }
      notEqual(value, options = this.validatorOptions) {
        return value ? this.false(options) : this.true(options);
      }
      handle(value) {
        return typeof value === "boolean" ? Result.ok(value) : Result.err(new ValidationError("s.boolean()", this.validatorOptions.message ?? "Expected a boolean primitive", value));
      }
    };
    __name2(_BooleanValidator, "BooleanValidator");
    BooleanValidator = _BooleanValidator;
    __name(dateComparator, "dateComparator");
    __name2(dateComparator, "dateComparator");
    __name(dateLessThan, "dateLessThan");
    __name2(dateLessThan, "dateLessThan");
    __name(dateLessThanOrEqual, "dateLessThanOrEqual");
    __name2(dateLessThanOrEqual, "dateLessThanOrEqual");
    __name(dateGreaterThan, "dateGreaterThan");
    __name2(dateGreaterThan, "dateGreaterThan");
    __name(dateGreaterThanOrEqual, "dateGreaterThanOrEqual");
    __name2(dateGreaterThanOrEqual, "dateGreaterThanOrEqual");
    __name(dateEqual, "dateEqual");
    __name2(dateEqual, "dateEqual");
    __name(dateNotEqual, "dateNotEqual");
    __name2(dateNotEqual, "dateNotEqual");
    __name(dateInvalid, "dateInvalid");
    __name2(dateInvalid, "dateInvalid");
    __name(dateValid, "dateValid");
    __name2(dateValid, "dateValid");
    _DateValidator = class _DateValidator2 extends BaseValidator {
      static {
        __name(this, "_DateValidator");
      }
      lessThan(date, options = this.validatorOptions) {
        return this.addConstraint(dateLessThan(new Date(date), options));
      }
      lessThanOrEqual(date, options = this.validatorOptions) {
        return this.addConstraint(dateLessThanOrEqual(new Date(date), options));
      }
      greaterThan(date, options = this.validatorOptions) {
        return this.addConstraint(dateGreaterThan(new Date(date), options));
      }
      greaterThanOrEqual(date, options = this.validatorOptions) {
        return this.addConstraint(dateGreaterThanOrEqual(new Date(date), options));
      }
      equal(date, options = this.validatorOptions) {
        const resolved = new Date(date);
        return Number.isNaN(resolved.getTime()) ? this.invalid(options) : this.addConstraint(dateEqual(resolved, options));
      }
      notEqual(date, options = this.validatorOptions) {
        const resolved = new Date(date);
        return Number.isNaN(resolved.getTime()) ? this.valid(options) : this.addConstraint(dateNotEqual(resolved, options));
      }
      valid(options = this.validatorOptions) {
        return this.addConstraint(dateValid(options));
      }
      invalid(options = this.validatorOptions) {
        return this.addConstraint(dateInvalid(options));
      }
      handle(value) {
        return value instanceof Date ? Result.ok(value) : Result.err(new ValidationError("s.date()", this.validatorOptions.message ?? "Expected a Date", value));
      }
    };
    __name2(_DateValidator, "DateValidator");
    DateValidator = _DateValidator;
    _ExpectedValidationError = class _ExpectedValidationError2 extends ValidationError {
      static {
        __name(this, "_ExpectedValidationError");
      }
      constructor(validator, message, given, expected) {
        super(validator, message, given);
        this.expected = expected;
      }
      toJSON() {
        return {
          name: this.name,
          validator: this.validator,
          given: this.given,
          expected: this.expected,
          message: this.message
        };
      }
      [customInspectSymbolStackLess](depth, options) {
        const validator = options.stylize(this.validator, "string");
        if (depth < 0) {
          return options.stylize(`[ExpectedValidationError: ${validator}]`, "special");
        }
        const newOptions = { ...options, depth: options.depth === null ? null : options.depth - 1 };
        const padding = `
  ${options.stylize("|", "undefined")} `;
        const expected = inspect2(this.expected, newOptions).replace(/\n/g, padding);
        const given = inspect2(this.given, newOptions).replace(/\n/g, padding);
        const header = `${options.stylize("ExpectedValidationError", "special")} > ${validator}`;
        const message = options.stylize(this.message, "regexp");
        const expectedBlock = `
  ${options.stylize("Expected:", "string")}${padding}${expected}`;
        const givenBlock = `
  ${options.stylize("Received:", "regexp")}${padding}${given}`;
        return `${header}
  ${message}
${expectedBlock}
${givenBlock}`;
      }
    };
    __name2(_ExpectedValidationError, "ExpectedValidationError");
    ExpectedValidationError = _ExpectedValidationError;
    _InstanceValidator = class _InstanceValidator2 extends BaseValidator {
      static {
        __name(this, "_InstanceValidator");
      }
      constructor(expected, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.expected = expected;
      }
      handle(value) {
        return value instanceof this.expected ? Result.ok(value) : Result.err(new ExpectedValidationError("s.instance(V)", this.validatorOptions.message ?? "Expected", value, this.expected));
      }
      clone() {
        return Reflect.construct(this.constructor, [this.expected, this.validatorOptions, this.constraints]);
      }
    };
    __name2(_InstanceValidator, "InstanceValidator");
    InstanceValidator = _InstanceValidator;
    _LiteralValidator = class _LiteralValidator2 extends BaseValidator {
      static {
        __name(this, "_LiteralValidator");
      }
      constructor(literal, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.expected = literal;
      }
      handle(value) {
        return Object.is(value, this.expected) ? Result.ok(value) : Result.err(
          new ExpectedValidationError("s.literal(V)", this.validatorOptions.message ?? "Expected values to be equals", value, this.expected)
        );
      }
      clone() {
        return Reflect.construct(this.constructor, [this.expected, this.validatorOptions, this.constraints]);
      }
    };
    __name2(_LiteralValidator, "LiteralValidator");
    LiteralValidator = _LiteralValidator;
    _NeverValidator = class _NeverValidator2 extends BaseValidator {
      static {
        __name(this, "_NeverValidator");
      }
      handle(value) {
        return Result.err(new ValidationError("s.never()", this.validatorOptions.message ?? "Expected a value to not be passed", value));
      }
    };
    __name2(_NeverValidator, "NeverValidator");
    NeverValidator = _NeverValidator;
    _NullishValidator = class _NullishValidator2 extends BaseValidator {
      static {
        __name(this, "_NullishValidator");
      }
      handle(value) {
        return value === void 0 || value === null ? Result.ok(value) : Result.err(new ValidationError("s.nullish()", this.validatorOptions.message ?? "Expected undefined or null", value));
      }
    };
    __name2(_NullishValidator, "NullishValidator");
    NullishValidator = _NullishValidator;
    __name(numberComparator, "numberComparator");
    __name2(numberComparator, "numberComparator");
    __name(numberLessThan, "numberLessThan");
    __name2(numberLessThan, "numberLessThan");
    __name(numberLessThanOrEqual, "numberLessThanOrEqual");
    __name2(numberLessThanOrEqual, "numberLessThanOrEqual");
    __name(numberGreaterThan, "numberGreaterThan");
    __name2(numberGreaterThan, "numberGreaterThan");
    __name(numberGreaterThanOrEqual, "numberGreaterThanOrEqual");
    __name2(numberGreaterThanOrEqual, "numberGreaterThanOrEqual");
    __name(numberEqual, "numberEqual");
    __name2(numberEqual, "numberEqual");
    __name(numberNotEqual, "numberNotEqual");
    __name2(numberNotEqual, "numberNotEqual");
    __name(numberInt, "numberInt");
    __name2(numberInt, "numberInt");
    __name(numberSafeInt, "numberSafeInt");
    __name2(numberSafeInt, "numberSafeInt");
    __name(numberFinite, "numberFinite");
    __name2(numberFinite, "numberFinite");
    __name(numberNaN, "numberNaN");
    __name2(numberNaN, "numberNaN");
    __name(numberNotNaN, "numberNotNaN");
    __name2(numberNotNaN, "numberNotNaN");
    __name(numberDivisibleBy, "numberDivisibleBy");
    __name2(numberDivisibleBy, "numberDivisibleBy");
    _NumberValidator = class _NumberValidator2 extends BaseValidator {
      static {
        __name(this, "_NumberValidator");
      }
      lessThan(number, options = this.validatorOptions) {
        return this.addConstraint(numberLessThan(number, options));
      }
      lessThanOrEqual(number, options = this.validatorOptions) {
        return this.addConstraint(numberLessThanOrEqual(number, options));
      }
      greaterThan(number, options = this.validatorOptions) {
        return this.addConstraint(numberGreaterThan(number, options));
      }
      greaterThanOrEqual(number, options = this.validatorOptions) {
        return this.addConstraint(numberGreaterThanOrEqual(number, options));
      }
      equal(number, options = this.validatorOptions) {
        return Number.isNaN(number) ? this.addConstraint(numberNaN(options)) : this.addConstraint(numberEqual(number, options));
      }
      notEqual(number, options = this.validatorOptions) {
        return Number.isNaN(number) ? this.addConstraint(numberNotNaN(options)) : this.addConstraint(numberNotEqual(number, options));
      }
      int(options = this.validatorOptions) {
        return this.addConstraint(numberInt(options));
      }
      safeInt(options = this.validatorOptions) {
        return this.addConstraint(numberSafeInt(options));
      }
      finite(options = this.validatorOptions) {
        return this.addConstraint(numberFinite(options));
      }
      positive(options = this.validatorOptions) {
        return this.greaterThanOrEqual(0, options);
      }
      negative(options = this.validatorOptions) {
        return this.lessThan(0, options);
      }
      divisibleBy(divider, options = this.validatorOptions) {
        return this.addConstraint(numberDivisibleBy(divider, options));
      }
      abs(options = this.validatorOptions) {
        return this.transform(Math.abs, options);
      }
      sign(options = this.validatorOptions) {
        return this.transform(Math.sign, options);
      }
      trunc(options = this.validatorOptions) {
        return this.transform(Math.trunc, options);
      }
      floor(options = this.validatorOptions) {
        return this.transform(Math.floor, options);
      }
      fround(options = this.validatorOptions) {
        return this.transform(Math.fround, options);
      }
      round(options = this.validatorOptions) {
        return this.transform(Math.round, options);
      }
      ceil(options = this.validatorOptions) {
        return this.transform(Math.ceil, options);
      }
      handle(value) {
        return typeof value === "number" ? Result.ok(value) : Result.err(new ValidationError("s.number()", this.validatorOptions.message ?? "Expected a number primitive", value));
      }
    };
    __name2(_NumberValidator, "NumberValidator");
    NumberValidator = _NumberValidator;
    _MissingPropertyError = class _MissingPropertyError2 extends BaseError {
      static {
        __name(this, "_MissingPropertyError");
      }
      constructor(property, validatorOptions) {
        super(validatorOptions?.message ?? "A required property is missing");
        this.property = property;
      }
      toJSON() {
        return {
          name: this.name,
          message: this.message,
          property: this.property
        };
      }
      [customInspectSymbolStackLess](depth, options) {
        const property = options.stylize(this.property.toString(), "string");
        if (depth < 0) {
          return options.stylize(`[MissingPropertyError: ${property}]`, "special");
        }
        const header = `${options.stylize("MissingPropertyError", "special")} > ${property}`;
        const message = options.stylize(this.message, "regexp");
        return `${header}
  ${message}`;
      }
    };
    __name2(_MissingPropertyError, "MissingPropertyError");
    MissingPropertyError = _MissingPropertyError;
    _UnknownPropertyError = class _UnknownPropertyError2 extends BaseError {
      static {
        __name(this, "_UnknownPropertyError");
      }
      constructor(property, value, options) {
        super(options?.message ?? "Received unexpected property");
        this.property = property;
        this.value = value;
      }
      toJSON() {
        return {
          name: this.name,
          message: this.message,
          property: this.property,
          value: this.value
        };
      }
      [customInspectSymbolStackLess](depth, options) {
        const property = options.stylize(this.property.toString(), "string");
        if (depth < 0) {
          return options.stylize(`[UnknownPropertyError: ${property}]`, "special");
        }
        const newOptions = { ...options, depth: options.depth === null ? null : options.depth - 1, compact: true };
        const padding = `
  ${options.stylize("|", "undefined")} `;
        const given = inspect2(this.value, newOptions).replace(/\n/g, padding);
        const header = `${options.stylize("UnknownPropertyError", "special")} > ${property}`;
        const message = options.stylize(this.message, "regexp");
        const givenBlock = `
  ${options.stylize("Received:", "regexp")}${padding}${given}`;
        return `${header}
  ${message}
${givenBlock}`;
      }
    };
    __name2(_UnknownPropertyError, "UnknownPropertyError");
    UnknownPropertyError = _UnknownPropertyError;
    _DefaultValidator = class _DefaultValidator2 extends BaseValidator {
      static {
        __name(this, "_DefaultValidator");
      }
      constructor(validator, value, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.validator = validator;
        this.defaultValue = value;
      }
      default(value, options = this.validatorOptions) {
        const clone = this.clone();
        clone.validatorOptions = options;
        clone.defaultValue = value;
        return clone;
      }
      handle(value) {
        return typeof value === "undefined" ? Result.ok(getValue(this.defaultValue)) : this.validator["handle"](value);
      }
      clone() {
        return Reflect.construct(this.constructor, [this.validator, this.defaultValue, this.validatorOptions, this.constraints]);
      }
    };
    __name2(_DefaultValidator, "DefaultValidator");
    DefaultValidator = _DefaultValidator;
    _CombinedError = class _CombinedError2 extends BaseError {
      static {
        __name(this, "_CombinedError");
      }
      constructor(errors, validatorOptions) {
        super(validatorOptions?.message ?? "Received one or more errors");
        this.errors = errors;
      }
      [customInspectSymbolStackLess](depth, options) {
        if (depth < 0) {
          return options.stylize("[CombinedError]", "special");
        }
        const newOptions = { ...options, depth: options.depth === null ? null : options.depth - 1, compact: true };
        const padding = `
  ${options.stylize("|", "undefined")} `;
        const header = `${options.stylize("CombinedError", "special")} (${options.stylize(this.errors.length.toString(), "number")})`;
        const message = options.stylize(this.message, "regexp");
        const errors = this.errors.map((error, i3) => {
          const index = options.stylize((i3 + 1).toString(), "number");
          const body = error[customInspectSymbolStackLess](depth - 1, newOptions).replace(/\n/g, padding);
          return `  ${index} ${body}`;
        }).join("\n\n");
        return `${header}
  ${message}

${errors}`;
      }
    };
    __name2(_CombinedError, "CombinedError");
    CombinedError = _CombinedError;
    _UnionValidator = class _UnionValidator2 extends BaseValidator {
      static {
        __name(this, "_UnionValidator");
      }
      constructor(validators, validatorOptions, constraints = []) {
        super(validatorOptions, constraints);
        this.validators = validators;
      }
      optional(options = this.validatorOptions) {
        if (this.validators.length === 0)
          return new _UnionValidator2([new LiteralValidator(void 0, options)], this.validatorOptions, this.constraints);
        const [validator] = this.validators;
        if (validator instanceof LiteralValidator) {
          if (validator.expected === void 0)
            return this.clone();
          if (validator.expected === null) {
            return new _UnionValidator2(
              [new NullishValidator(options), ...this.validators.slice(1)],
              this.validatorOptions,
              this.constraints
            );
          }
        } else if (validator instanceof NullishValidator) {
          return this.clone();
        }
        return new _UnionValidator2([new LiteralValidator(void 0, options), ...this.validators], this.validatorOptions);
      }
      required(options = this.validatorOptions) {
        if (this.validators.length === 0)
          return this.clone();
        const [validator] = this.validators;
        if (validator instanceof LiteralValidator) {
          if (validator.expected === void 0) {
            return new _UnionValidator2(this.validators.slice(1), this.validatorOptions, this.constraints);
          }
        } else if (validator instanceof NullishValidator) {
          return new _UnionValidator2(
            [new LiteralValidator(null, options), ...this.validators.slice(1)],
            this.validatorOptions,
            this.constraints
          );
        }
        return this.clone();
      }
      nullable(options = this.validatorOptions) {
        if (this.validators.length === 0) {
          return new _UnionValidator2([new LiteralValidator(null, options)], this.validatorOptions, this.constraints);
        }
        const [validator] = this.validators;
        if (validator instanceof LiteralValidator) {
          if (validator.expected === null)
            return this.clone();
          if (validator.expected === void 0) {
            return new _UnionValidator2(
              [new NullishValidator(options), ...this.validators.slice(1)],
              this.validatorOptions,
              this.constraints
            );
          }
        } else if (validator instanceof NullishValidator) {
          return this.clone();
        }
        return new _UnionValidator2([new LiteralValidator(null, options), ...this.validators], this.validatorOptions);
      }
      nullish(options = this.validatorOptions) {
        if (this.validators.length === 0) {
          return new _UnionValidator2([new NullishValidator(options)], options, this.constraints);
        }
        const [validator] = this.validators;
        if (validator instanceof LiteralValidator) {
          if (validator.expected === null || validator.expected === void 0) {
            return new _UnionValidator2(
              [new NullishValidator(options), ...this.validators.slice(1)],
              options,
              this.constraints
            );
          }
        } else if (validator instanceof NullishValidator) {
          return this.clone();
        }
        return new _UnionValidator2([new NullishValidator(options), ...this.validators], options);
      }
      or(...predicates) {
        return new _UnionValidator2([...this.validators, ...predicates], this.validatorOptions);
      }
      clone() {
        return Reflect.construct(this.constructor, [this.validators, this.validatorOptions, this.constraints]);
      }
      handle(value) {
        const errors = [];
        for (const validator of this.validators) {
          const result = validator.run(value);
          if (result.isOk())
            return result;
          errors.push(result.error);
        }
        return Result.err(new CombinedError(errors, this.validatorOptions));
      }
    };
    __name2(_UnionValidator, "UnionValidator");
    UnionValidator = _UnionValidator;
    _ObjectValidator = class _ObjectValidator2 extends BaseValidator {
      static {
        __name(this, "_ObjectValidator");
      }
      constructor(shape, strategy = 0, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.keys = [];
        this.requiredKeys = /* @__PURE__ */ new Map();
        this.possiblyUndefinedKeys = /* @__PURE__ */ new Map();
        this.possiblyUndefinedKeysWithDefaults = /* @__PURE__ */ new Map();
        this.shape = shape;
        this.strategy = strategy;
        switch (this.strategy) {
          case 0:
            this.handleStrategy = (value) => this.handleIgnoreStrategy(value);
            break;
          case 1: {
            this.handleStrategy = (value) => this.handleStrictStrategy(value);
            break;
          }
          case 2:
            this.handleStrategy = (value) => this.handlePassthroughStrategy(value);
            break;
        }
        const shapeEntries = Object.entries(shape);
        this.keys = shapeEntries.map(([key]) => key);
        for (const [key, validator] of shapeEntries) {
          if (validator instanceof UnionValidator) {
            const [possiblyLiteralOrNullishPredicate] = validator["validators"];
            if (possiblyLiteralOrNullishPredicate instanceof NullishValidator) {
              this.possiblyUndefinedKeys.set(key, validator);
            } else if (possiblyLiteralOrNullishPredicate instanceof LiteralValidator) {
              if (possiblyLiteralOrNullishPredicate.expected === void 0) {
                this.possiblyUndefinedKeys.set(key, validator);
              } else {
                this.requiredKeys.set(key, validator);
              }
            } else if (validator instanceof DefaultValidator) {
              this.possiblyUndefinedKeysWithDefaults.set(key, validator);
            } else {
              this.requiredKeys.set(key, validator);
            }
          } else if (validator instanceof NullishValidator) {
            this.possiblyUndefinedKeys.set(key, validator);
          } else if (validator instanceof LiteralValidator) {
            if (validator.expected === void 0) {
              this.possiblyUndefinedKeys.set(key, validator);
            } else {
              this.requiredKeys.set(key, validator);
            }
          } else if (validator instanceof DefaultValidator) {
            this.possiblyUndefinedKeysWithDefaults.set(key, validator);
          } else {
            this.requiredKeys.set(key, validator);
          }
        }
      }
      strict(options = this.validatorOptions) {
        return Reflect.construct(this.constructor, [this.shape, 1, options, this.constraints]);
      }
      ignore(options = this.validatorOptions) {
        return Reflect.construct(this.constructor, [this.shape, 0, options, this.constraints]);
      }
      passthrough(options = this.validatorOptions) {
        return Reflect.construct(this.constructor, [this.shape, 2, options, this.constraints]);
      }
      partial(options = this.validatorOptions) {
        const shape = Object.fromEntries(this.keys.map((key) => [key, this.shape[key].optional(options)]));
        return Reflect.construct(this.constructor, [shape, this.strategy, options, this.constraints]);
      }
      required(options = this.validatorOptions) {
        const shape = Object.fromEntries(
          this.keys.map((key) => {
            let validator = this.shape[key];
            if (validator instanceof UnionValidator)
              validator = validator.required(options);
            return [key, validator];
          })
        );
        return Reflect.construct(this.constructor, [shape, this.strategy, options, this.constraints]);
      }
      extend(schema, options = this.validatorOptions) {
        const shape = { ...this.shape, ...schema instanceof _ObjectValidator2 ? schema.shape : schema };
        return Reflect.construct(this.constructor, [shape, this.strategy, options, this.constraints]);
      }
      pick(keys, options = this.validatorOptions) {
        const shape = Object.fromEntries(
          keys.filter((key) => this.keys.includes(key)).map((key) => [key, this.shape[key]])
        );
        return Reflect.construct(this.constructor, [shape, this.strategy, options, this.constraints]);
      }
      omit(keys, options = this.validatorOptions) {
        const shape = Object.fromEntries(
          this.keys.filter((key) => !keys.includes(key)).map((key) => [key, this.shape[key]])
        );
        return Reflect.construct(this.constructor, [shape, this.strategy, options, this.constraints]);
      }
      handle(value) {
        const typeOfValue = typeof value;
        if (typeOfValue !== "object") {
          return Result.err(
            new ValidationError(
              "s.object(T)",
              this.validatorOptions.message ?? `Expected the value to be an object, but received ${typeOfValue} instead`,
              value
            )
          );
        }
        if (value === null) {
          return Result.err(new ValidationError("s.object(T)", this.validatorOptions.message ?? "Expected the value to not be null", value));
        }
        if (Array.isArray(value)) {
          return Result.err(new ValidationError("s.object(T)", this.validatorOptions.message ?? "Expected the value to not be an array", value));
        }
        if (!this.shouldRunConstraints) {
          return Result.ok(value);
        }
        for (const predicate of Object.values(this.shape)) {
          predicate.setParent(this.parent ?? value);
        }
        return this.handleStrategy(value);
      }
      clone() {
        return Reflect.construct(this.constructor, [this.shape, this.strategy, this.validatorOptions, this.constraints]);
      }
      handleIgnoreStrategy(value) {
        const errors = [];
        const finalObject = {};
        const inputEntries = new Map(Object.entries(value));
        const runPredicate = /* @__PURE__ */ __name2((key, predicate) => {
          const result = predicate.run(value[key]);
          if (result.isOk()) {
            finalObject[key] = result.value;
          } else {
            const error = result.error;
            errors.push([key, error]);
          }
        }, "runPredicate");
        for (const [key, predicate] of this.requiredKeys) {
          if (inputEntries.delete(key)) {
            runPredicate(key, predicate);
          } else {
            errors.push([key, new MissingPropertyError(key, this.validatorOptions)]);
          }
        }
        for (const [key, validator] of this.possiblyUndefinedKeysWithDefaults) {
          inputEntries.delete(key);
          runPredicate(key, validator);
        }
        if (inputEntries.size === 0) {
          return errors.length === 0 ? Result.ok(finalObject) : Result.err(new CombinedPropertyError(errors, this.validatorOptions));
        }
        const checkInputEntriesInsteadOfSchemaKeys = this.possiblyUndefinedKeys.size > inputEntries.size;
        if (checkInputEntriesInsteadOfSchemaKeys) {
          for (const [key] of inputEntries) {
            const predicate = this.possiblyUndefinedKeys.get(key);
            if (predicate) {
              runPredicate(key, predicate);
            }
          }
        } else {
          for (const [key, predicate] of this.possiblyUndefinedKeys) {
            if (inputEntries.delete(key)) {
              runPredicate(key, predicate);
            }
          }
        }
        return errors.length === 0 ? Result.ok(finalObject) : Result.err(new CombinedPropertyError(errors, this.validatorOptions));
      }
      handleStrictStrategy(value) {
        const errors = [];
        const finalResult = {};
        const inputEntries = new Map(Object.entries(value));
        const runPredicate = /* @__PURE__ */ __name2((key, predicate) => {
          const result = predicate.run(value[key]);
          if (result.isOk()) {
            finalResult[key] = result.value;
          } else {
            const error = result.error;
            errors.push([key, error]);
          }
        }, "runPredicate");
        for (const [key, predicate] of this.requiredKeys) {
          if (inputEntries.delete(key)) {
            runPredicate(key, predicate);
          } else {
            errors.push([key, new MissingPropertyError(key, this.validatorOptions)]);
          }
        }
        for (const [key, validator] of this.possiblyUndefinedKeysWithDefaults) {
          inputEntries.delete(key);
          runPredicate(key, validator);
        }
        for (const [key, predicate] of this.possiblyUndefinedKeys) {
          if (inputEntries.size === 0) {
            break;
          }
          if (inputEntries.delete(key)) {
            runPredicate(key, predicate);
          }
        }
        if (inputEntries.size !== 0) {
          for (const [key, value2] of inputEntries.entries()) {
            errors.push([key, new UnknownPropertyError(key, value2, this.validatorOptions)]);
          }
        }
        return errors.length === 0 ? Result.ok(finalResult) : Result.err(new CombinedPropertyError(errors, this.validatorOptions));
      }
      handlePassthroughStrategy(value) {
        const result = this.handleIgnoreStrategy(value);
        return result.isErr() ? result : Result.ok({ ...value, ...result.value });
      }
    };
    __name2(_ObjectValidator, "ObjectValidator");
    ObjectValidator = _ObjectValidator;
    _PassthroughValidator = class _PassthroughValidator2 extends BaseValidator {
      static {
        __name(this, "_PassthroughValidator");
      }
      handle(value) {
        return Result.ok(value);
      }
    };
    __name2(_PassthroughValidator, "PassthroughValidator");
    PassthroughValidator = _PassthroughValidator;
    _RecordValidator = class _RecordValidator2 extends BaseValidator {
      static {
        __name(this, "_RecordValidator");
      }
      constructor(validator, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.validator = validator;
      }
      clone() {
        return Reflect.construct(this.constructor, [this.validator, this.validatorOptions, this.constraints]);
      }
      handle(value) {
        if (typeof value !== "object") {
          return Result.err(new ValidationError("s.record(T)", this.validatorOptions.message ?? "Expected an object", value));
        }
        if (value === null) {
          return Result.err(new ValidationError("s.record(T)", this.validatorOptions.message ?? "Expected the value to not be null", value));
        }
        if (Array.isArray(value)) {
          return Result.err(new ValidationError("s.record(T)", this.validatorOptions.message ?? "Expected the value to not be an array", value));
        }
        if (!this.shouldRunConstraints) {
          return Result.ok(value);
        }
        const errors = [];
        const transformed = {};
        for (const [key, val] of Object.entries(value)) {
          const result = this.validator.run(val);
          if (result.isOk())
            transformed[key] = result.value;
          else
            errors.push([key, result.error]);
        }
        return errors.length === 0 ? Result.ok(transformed) : Result.err(new CombinedPropertyError(errors, this.validatorOptions));
      }
    };
    __name2(_RecordValidator, "RecordValidator");
    RecordValidator = _RecordValidator;
    _SetValidator = class _SetValidator2 extends BaseValidator {
      static {
        __name(this, "_SetValidator");
      }
      constructor(validator, validatorOptions, constraints = []) {
        super(validatorOptions, constraints);
        this.validator = validator;
      }
      clone() {
        return Reflect.construct(this.constructor, [this.validator, this.validatorOptions, this.constraints]);
      }
      handle(values) {
        if (!(values instanceof Set)) {
          return Result.err(new ValidationError("s.set(T)", this.validatorOptions.message ?? "Expected a set", values));
        }
        if (!this.shouldRunConstraints) {
          return Result.ok(values);
        }
        const errors = [];
        const transformed = /* @__PURE__ */ new Set();
        for (const value of values) {
          const result = this.validator.run(value);
          if (result.isOk())
            transformed.add(result.value);
          else
            errors.push(result.error);
        }
        return errors.length === 0 ? Result.ok(transformed) : Result.err(new CombinedError(errors, this.validatorOptions));
      }
    };
    __name2(_SetValidator, "SetValidator");
    SetValidator = _SetValidator;
    accountRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]$/i;
    __name(validateEmail, "validateEmail");
    __name2(validateEmail, "validateEmail");
    __name(validateEmailDomain, "validateEmailDomain");
    __name2(validateEmailDomain, "validateEmailDomain");
    v4Seg = "(?:[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])";
    v4Str = `(${v4Seg}[.]){3}${v4Seg}`;
    IPv4Reg = new RegExp(`^${v4Str}$`);
    v6Seg = "(?:[0-9a-fA-F]{1,4})";
    IPv6Reg = new RegExp(
      `^((?:${v6Seg}:){7}(?:${v6Seg}|:)|(?:${v6Seg}:){6}(?:${v4Str}|:${v6Seg}|:)|(?:${v6Seg}:){5}(?::${v4Str}|(:${v6Seg}){1,2}|:)|(?:${v6Seg}:){4}(?:(:${v6Seg}){0,1}:${v4Str}|(:${v6Seg}){1,3}|:)|(?:${v6Seg}:){3}(?:(:${v6Seg}){0,2}:${v4Str}|(:${v6Seg}){1,4}|:)|(?:${v6Seg}:){2}(?:(:${v6Seg}){0,3}:${v4Str}|(:${v6Seg}){1,5}|:)|(?:${v6Seg}:){1}(?:(:${v6Seg}){0,4}:${v4Str}|(:${v6Seg}){1,6}|:)|(?::((?::${v6Seg}){0,5}:${v4Str}|(?::${v6Seg}){1,7}|:)))(%[0-9a-zA-Z-.:]{1,})?$`
    );
    __name(isIPv4, "isIPv4");
    __name2(isIPv4, "isIPv4");
    __name(isIPv6, "isIPv6");
    __name2(isIPv6, "isIPv6");
    __name(isIP, "isIP");
    __name2(isIP, "isIP");
    phoneNumberRegex = /^((?:\+|0{0,2})\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;
    __name(validatePhoneNumber, "validatePhoneNumber");
    __name2(validatePhoneNumber, "validatePhoneNumber");
    _MultiplePossibilitiesConstraintError = class _MultiplePossibilitiesConstraintError2 extends BaseConstraintError {
      static {
        __name(this, "_MultiplePossibilitiesConstraintError");
      }
      constructor(constraint, message, given, expected) {
        super(constraint, message, given);
        this.expected = expected;
      }
      toJSON() {
        return {
          name: this.name,
          message: this.message,
          constraint: this.constraint,
          given: this.given,
          expected: this.expected
        };
      }
      [customInspectSymbolStackLess](depth, options) {
        const constraint = options.stylize(this.constraint, "string");
        if (depth < 0) {
          return options.stylize(`[MultiplePossibilitiesConstraintError: ${constraint}]`, "special");
        }
        const newOptions = { ...options, depth: options.depth === null ? null : options.depth - 1 };
        const verticalLine = options.stylize("|", "undefined");
        const padding = `
  ${verticalLine} `;
        const given = inspect2(this.given, newOptions).replace(/\n/g, padding);
        const header = `${options.stylize("MultiplePossibilitiesConstraintError", "special")} > ${constraint}`;
        const message = options.stylize(this.message, "regexp");
        const expectedPadding = `
  ${verticalLine} - `;
        const expectedBlock = `
  ${options.stylize("Expected any of the following:", "string")}${expectedPadding}${this.expected.map((possible) => options.stylize(possible, "boolean")).join(expectedPadding)}`;
        const givenBlock = `
  ${options.stylize("Received:", "regexp")}${padding}${given}`;
        return `${header}
  ${message}
${expectedBlock}
${givenBlock}`;
      }
    };
    __name2(_MultiplePossibilitiesConstraintError, "MultiplePossibilitiesConstraintError");
    MultiplePossibilitiesConstraintError = _MultiplePossibilitiesConstraintError;
    __name(combinedErrorFn, "combinedErrorFn");
    __name2(combinedErrorFn, "combinedErrorFn");
    __name(createUrlValidators, "createUrlValidators");
    __name2(createUrlValidators, "createUrlValidators");
    __name(allowedProtocolsFn, "allowedProtocolsFn");
    __name2(allowedProtocolsFn, "allowedProtocolsFn");
    __name(allowedDomainsFn, "allowedDomainsFn");
    __name2(allowedDomainsFn, "allowedDomainsFn");
    __name(stringLengthComparator, "stringLengthComparator");
    __name2(stringLengthComparator, "stringLengthComparator");
    __name(stringLengthLessThan, "stringLengthLessThan");
    __name2(stringLengthLessThan, "stringLengthLessThan");
    __name(stringLengthLessThanOrEqual, "stringLengthLessThanOrEqual");
    __name2(stringLengthLessThanOrEqual, "stringLengthLessThanOrEqual");
    __name(stringLengthGreaterThan, "stringLengthGreaterThan");
    __name2(stringLengthGreaterThan, "stringLengthGreaterThan");
    __name(stringLengthGreaterThanOrEqual, "stringLengthGreaterThanOrEqual");
    __name2(stringLengthGreaterThanOrEqual, "stringLengthGreaterThanOrEqual");
    __name(stringLengthEqual, "stringLengthEqual");
    __name2(stringLengthEqual, "stringLengthEqual");
    __name(stringLengthNotEqual, "stringLengthNotEqual");
    __name2(stringLengthNotEqual, "stringLengthNotEqual");
    __name(stringEmail, "stringEmail");
    __name2(stringEmail, "stringEmail");
    __name(stringRegexValidator, "stringRegexValidator");
    __name2(stringRegexValidator, "stringRegexValidator");
    __name(stringUrl, "stringUrl");
    __name2(stringUrl, "stringUrl");
    __name(stringIp, "stringIp");
    __name2(stringIp, "stringIp");
    __name(stringRegex, "stringRegex");
    __name2(stringRegex, "stringRegex");
    __name(stringUuid, "stringUuid");
    __name2(stringUuid, "stringUuid");
    __name(stringDate, "stringDate");
    __name2(stringDate, "stringDate");
    __name(stringPhone, "stringPhone");
    __name2(stringPhone, "stringPhone");
    _StringValidator = class _StringValidator2 extends BaseValidator {
      static {
        __name(this, "_StringValidator");
      }
      lengthLessThan(length, options = this.validatorOptions) {
        return this.addConstraint(stringLengthLessThan(length, options));
      }
      lengthLessThanOrEqual(length, options = this.validatorOptions) {
        return this.addConstraint(stringLengthLessThanOrEqual(length, options));
      }
      lengthGreaterThan(length, options = this.validatorOptions) {
        return this.addConstraint(stringLengthGreaterThan(length, options));
      }
      lengthGreaterThanOrEqual(length, options = this.validatorOptions) {
        return this.addConstraint(stringLengthGreaterThanOrEqual(length, options));
      }
      lengthEqual(length, options = this.validatorOptions) {
        return this.addConstraint(stringLengthEqual(length, options));
      }
      lengthNotEqual(length, options = this.validatorOptions) {
        return this.addConstraint(stringLengthNotEqual(length, options));
      }
      email(options = this.validatorOptions) {
        return this.addConstraint(stringEmail(options));
      }
      url(options, validatorOptions = this.validatorOptions) {
        const urlOptions = this.isUrlOptions(options);
        if (urlOptions) {
          return this.addConstraint(stringUrl(options, validatorOptions));
        }
        return this.addConstraint(stringUrl(void 0, validatorOptions));
      }
      uuid(options, validatorOptions = this.validatorOptions) {
        const stringUuidOptions = this.isStringUuidOptions(options);
        if (stringUuidOptions) {
          return this.addConstraint(stringUuid(options, validatorOptions));
        }
        return this.addConstraint(stringUuid(void 0, validatorOptions));
      }
      regex(regex, options = this.validatorOptions) {
        return this.addConstraint(stringRegex(regex, options));
      }
      date(options = this.validatorOptions) {
        return this.addConstraint(stringDate(options));
      }
      ipv4(options = this.validatorOptions) {
        return this.ip(4, options);
      }
      ipv6(options = this.validatorOptions) {
        return this.ip(6, options);
      }
      ip(version, options = this.validatorOptions) {
        return this.addConstraint(stringIp(version, options));
      }
      phone(options = this.validatorOptions) {
        return this.addConstraint(stringPhone(options));
      }
      handle(value) {
        return typeof value === "string" ? Result.ok(value) : Result.err(new ValidationError("s.string()", this.validatorOptions.message ?? "Expected a string primitive", value));
      }
      isUrlOptions(options) {
        return options?.message === void 0;
      }
      isStringUuidOptions(options) {
        return options?.message === void 0;
      }
    };
    __name2(_StringValidator, "StringValidator");
    StringValidator = _StringValidator;
    _TupleValidator = class _TupleValidator2 extends BaseValidator {
      static {
        __name(this, "_TupleValidator");
      }
      constructor(validators, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.validators = [];
        this.validators = validators;
      }
      clone() {
        return Reflect.construct(this.constructor, [this.validators, this.validatorOptions, this.constraints]);
      }
      handle(values) {
        if (!Array.isArray(values)) {
          return Result.err(new ValidationError("s.tuple(T)", this.validatorOptions.message ?? "Expected an array", values));
        }
        if (values.length !== this.validators.length) {
          return Result.err(
            new ValidationError("s.tuple(T)", this.validatorOptions.message ?? `Expected an array of length ${this.validators.length}`, values)
          );
        }
        if (!this.shouldRunConstraints) {
          return Result.ok(values);
        }
        const errors = [];
        const transformed = [];
        for (let i3 = 0; i3 < values.length; i3++) {
          const result = this.validators[i3].run(values[i3]);
          if (result.isOk())
            transformed.push(result.value);
          else
            errors.push([i3, result.error]);
        }
        return errors.length === 0 ? Result.ok(transformed) : Result.err(new CombinedPropertyError(errors, this.validatorOptions));
      }
    };
    __name2(_TupleValidator, "TupleValidator");
    TupleValidator = _TupleValidator;
    _MapValidator = class _MapValidator2 extends BaseValidator {
      static {
        __name(this, "_MapValidator");
      }
      constructor(keyValidator, valueValidator2, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.keyValidator = keyValidator;
        this.valueValidator = valueValidator2;
      }
      clone() {
        return Reflect.construct(this.constructor, [this.keyValidator, this.valueValidator, this.validatorOptions, this.constraints]);
      }
      handle(value) {
        if (!(value instanceof Map)) {
          return Result.err(new ValidationError("s.map(K, V)", this.validatorOptions.message ?? "Expected a map", value));
        }
        if (!this.shouldRunConstraints) {
          return Result.ok(value);
        }
        const errors = [];
        const transformed = /* @__PURE__ */ new Map();
        for (const [key, val] of value.entries()) {
          const keyResult = this.keyValidator.run(key);
          const valueResult = this.valueValidator.run(val);
          const { length } = errors;
          if (keyResult.isErr())
            errors.push([key, keyResult.error]);
          if (valueResult.isErr())
            errors.push([key, valueResult.error]);
          if (errors.length === length)
            transformed.set(keyResult.value, valueResult.value);
        }
        return errors.length === 0 ? Result.ok(transformed) : Result.err(new CombinedPropertyError(errors, this.validatorOptions));
      }
    };
    __name2(_MapValidator, "MapValidator");
    MapValidator = _MapValidator;
    _LazyValidator = class _LazyValidator2 extends BaseValidator {
      static {
        __name(this, "_LazyValidator");
      }
      constructor(validator, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.validator = validator;
      }
      clone() {
        return Reflect.construct(this.constructor, [this.validator, this.validatorOptions, this.constraints]);
      }
      handle(values) {
        return this.validator(values).run(values);
      }
    };
    __name2(_LazyValidator, "LazyValidator");
    LazyValidator = _LazyValidator;
    _UnknownEnumValueError = class _UnknownEnumValueError2 extends BaseError {
      static {
        __name(this, "_UnknownEnumValueError");
      }
      constructor(value, keys, enumMappings, validatorOptions) {
        super(validatorOptions?.message ?? "Expected the value to be one of the following enum values:");
        this.value = value;
        this.enumKeys = keys;
        this.enumMappings = enumMappings;
      }
      toJSON() {
        return {
          name: this.name,
          message: this.message,
          value: this.value,
          enumKeys: this.enumKeys,
          enumMappings: [...this.enumMappings.entries()]
        };
      }
      [customInspectSymbolStackLess](depth, options) {
        const value = options.stylize(this.value.toString(), "string");
        if (depth < 0) {
          return options.stylize(`[UnknownEnumValueError: ${value}]`, "special");
        }
        const padding = `
  ${options.stylize("|", "undefined")} `;
        const pairs = this.enumKeys.map((key) => {
          const enumValue = this.enumMappings.get(key);
          return `${options.stylize(key, "string")} or ${options.stylize(
            enumValue.toString(),
            typeof enumValue === "number" ? "number" : "string"
          )}`;
        }).join(padding);
        const header = `${options.stylize("UnknownEnumValueError", "special")} > ${value}`;
        const message = options.stylize(this.message, "regexp");
        const pairsBlock = `${padding}${pairs}`;
        return `${header}
  ${message}
${pairsBlock}`;
      }
    };
    __name2(_UnknownEnumValueError, "UnknownEnumValueError");
    UnknownEnumValueError = _UnknownEnumValueError;
    _NativeEnumValidator = class _NativeEnumValidator2 extends BaseValidator {
      static {
        __name(this, "_NativeEnumValidator");
      }
      constructor(enumShape, validatorOptions = {}) {
        super(validatorOptions);
        this.hasNumericElements = false;
        this.enumMapping = /* @__PURE__ */ new Map();
        this.enumShape = enumShape;
        this.enumKeys = Object.keys(enumShape).filter((key) => {
          return typeof enumShape[enumShape[key]] !== "number";
        });
        for (const key of this.enumKeys) {
          const enumValue = enumShape[key];
          this.enumMapping.set(key, enumValue);
          this.enumMapping.set(enumValue, enumValue);
          if (typeof enumValue === "number") {
            this.hasNumericElements = true;
            this.enumMapping.set(`${enumValue}`, enumValue);
          }
        }
      }
      handle(value) {
        const typeOfValue = typeof value;
        if (typeOfValue === "number") {
          if (!this.hasNumericElements) {
            return Result.err(
              new ValidationError("s.nativeEnum(T)", this.validatorOptions.message ?? "Expected the value to be a string", value)
            );
          }
        } else if (typeOfValue !== "string") {
          return Result.err(
            new ValidationError("s.nativeEnum(T)", this.validatorOptions.message ?? "Expected the value to be a string or number", value)
          );
        }
        const casted = value;
        const possibleEnumValue = this.enumMapping.get(casted);
        return typeof possibleEnumValue === "undefined" ? Result.err(new UnknownEnumValueError(casted, this.enumKeys, this.enumMapping, this.validatorOptions)) : Result.ok(possibleEnumValue);
      }
      clone() {
        return Reflect.construct(this.constructor, [this.enumShape, this.validatorOptions]);
      }
    };
    __name2(_NativeEnumValidator, "NativeEnumValidator");
    NativeEnumValidator = _NativeEnumValidator;
    __name(typedArrayByteLengthComparator, "typedArrayByteLengthComparator");
    __name2(typedArrayByteLengthComparator, "typedArrayByteLengthComparator");
    __name(typedArrayByteLengthLessThan, "typedArrayByteLengthLessThan");
    __name2(typedArrayByteLengthLessThan, "typedArrayByteLengthLessThan");
    __name(typedArrayByteLengthLessThanOrEqual, "typedArrayByteLengthLessThanOrEqual");
    __name2(typedArrayByteLengthLessThanOrEqual, "typedArrayByteLengthLessThanOrEqual");
    __name(typedArrayByteLengthGreaterThan, "typedArrayByteLengthGreaterThan");
    __name2(typedArrayByteLengthGreaterThan, "typedArrayByteLengthGreaterThan");
    __name(typedArrayByteLengthGreaterThanOrEqual, "typedArrayByteLengthGreaterThanOrEqual");
    __name2(typedArrayByteLengthGreaterThanOrEqual, "typedArrayByteLengthGreaterThanOrEqual");
    __name(typedArrayByteLengthEqual, "typedArrayByteLengthEqual");
    __name2(typedArrayByteLengthEqual, "typedArrayByteLengthEqual");
    __name(typedArrayByteLengthNotEqual, "typedArrayByteLengthNotEqual");
    __name2(typedArrayByteLengthNotEqual, "typedArrayByteLengthNotEqual");
    __name(typedArrayByteLengthRange, "typedArrayByteLengthRange");
    __name2(typedArrayByteLengthRange, "typedArrayByteLengthRange");
    __name(typedArrayByteLengthRangeInclusive, "typedArrayByteLengthRangeInclusive");
    __name2(typedArrayByteLengthRangeInclusive, "typedArrayByteLengthRangeInclusive");
    __name(typedArrayByteLengthRangeExclusive, "typedArrayByteLengthRangeExclusive");
    __name2(typedArrayByteLengthRangeExclusive, "typedArrayByteLengthRangeExclusive");
    __name(typedArrayLengthComparator, "typedArrayLengthComparator");
    __name2(typedArrayLengthComparator, "typedArrayLengthComparator");
    __name(typedArrayLengthLessThan, "typedArrayLengthLessThan");
    __name2(typedArrayLengthLessThan, "typedArrayLengthLessThan");
    __name(typedArrayLengthLessThanOrEqual, "typedArrayLengthLessThanOrEqual");
    __name2(typedArrayLengthLessThanOrEqual, "typedArrayLengthLessThanOrEqual");
    __name(typedArrayLengthGreaterThan, "typedArrayLengthGreaterThan");
    __name2(typedArrayLengthGreaterThan, "typedArrayLengthGreaterThan");
    __name(typedArrayLengthGreaterThanOrEqual, "typedArrayLengthGreaterThanOrEqual");
    __name2(typedArrayLengthGreaterThanOrEqual, "typedArrayLengthGreaterThanOrEqual");
    __name(typedArrayLengthEqual, "typedArrayLengthEqual");
    __name2(typedArrayLengthEqual, "typedArrayLengthEqual");
    __name(typedArrayLengthNotEqual, "typedArrayLengthNotEqual");
    __name2(typedArrayLengthNotEqual, "typedArrayLengthNotEqual");
    __name(typedArrayLengthRange, "typedArrayLengthRange");
    __name2(typedArrayLengthRange, "typedArrayLengthRange");
    __name(typedArrayLengthRangeInclusive, "typedArrayLengthRangeInclusive");
    __name2(typedArrayLengthRangeInclusive, "typedArrayLengthRangeInclusive");
    __name(typedArrayLengthRangeExclusive, "typedArrayLengthRangeExclusive");
    __name2(typedArrayLengthRangeExclusive, "typedArrayLengthRangeExclusive");
    vowels = ["a", "e", "i", "o", "u"];
    aOrAn = /* @__PURE__ */ __name2((word) => {
      return `${vowels.includes(word[0].toLowerCase()) ? "an" : "a"} ${word}`;
    }, "aOrAn");
    TypedArrays = {
      Int8Array: /* @__PURE__ */ __name((x2) => x2 instanceof Int8Array, "Int8Array"),
      Uint8Array: /* @__PURE__ */ __name((x2) => x2 instanceof Uint8Array, "Uint8Array"),
      Uint8ClampedArray: /* @__PURE__ */ __name((x2) => x2 instanceof Uint8ClampedArray, "Uint8ClampedArray"),
      Int16Array: /* @__PURE__ */ __name((x2) => x2 instanceof Int16Array, "Int16Array"),
      Uint16Array: /* @__PURE__ */ __name((x2) => x2 instanceof Uint16Array, "Uint16Array"),
      Int32Array: /* @__PURE__ */ __name((x2) => x2 instanceof Int32Array, "Int32Array"),
      Uint32Array: /* @__PURE__ */ __name((x2) => x2 instanceof Uint32Array, "Uint32Array"),
      Float32Array: /* @__PURE__ */ __name((x2) => x2 instanceof Float32Array, "Float32Array"),
      Float64Array: /* @__PURE__ */ __name((x2) => x2 instanceof Float64Array, "Float64Array"),
      BigInt64Array: /* @__PURE__ */ __name((x2) => x2 instanceof BigInt64Array, "BigInt64Array"),
      BigUint64Array: /* @__PURE__ */ __name((x2) => x2 instanceof BigUint64Array, "BigUint64Array"),
      TypedArray: /* @__PURE__ */ __name((x2) => ArrayBuffer.isView(x2) && !(x2 instanceof DataView), "TypedArray")
    };
    _TypedArrayValidator = class _TypedArrayValidator2 extends BaseValidator {
      static {
        __name(this, "_TypedArrayValidator");
      }
      constructor(type, validatorOptions = {}, constraints = []) {
        super(validatorOptions, constraints);
        this.type = type;
      }
      byteLengthLessThan(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayByteLengthLessThan(length, options));
      }
      byteLengthLessThanOrEqual(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayByteLengthLessThanOrEqual(length, options));
      }
      byteLengthGreaterThan(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayByteLengthGreaterThan(length, options));
      }
      byteLengthGreaterThanOrEqual(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayByteLengthGreaterThanOrEqual(length, options));
      }
      byteLengthEqual(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayByteLengthEqual(length, options));
      }
      byteLengthNotEqual(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayByteLengthNotEqual(length, options));
      }
      byteLengthRange(start, endBefore, options = this.validatorOptions) {
        return this.addConstraint(typedArrayByteLengthRange(start, endBefore, options));
      }
      byteLengthRangeInclusive(startAt, endAt, options = this.validatorOptions) {
        return this.addConstraint(typedArrayByteLengthRangeInclusive(startAt, endAt, options));
      }
      byteLengthRangeExclusive(startAfter, endBefore, options = this.validatorOptions) {
        return this.addConstraint(typedArrayByteLengthRangeExclusive(startAfter, endBefore, options));
      }
      lengthLessThan(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayLengthLessThan(length, options));
      }
      lengthLessThanOrEqual(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayLengthLessThanOrEqual(length, options));
      }
      lengthGreaterThan(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayLengthGreaterThan(length, options));
      }
      lengthGreaterThanOrEqual(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayLengthGreaterThanOrEqual(length, options));
      }
      lengthEqual(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayLengthEqual(length, options));
      }
      lengthNotEqual(length, options = this.validatorOptions) {
        return this.addConstraint(typedArrayLengthNotEqual(length, options));
      }
      lengthRange(start, endBefore, options = this.validatorOptions) {
        return this.addConstraint(typedArrayLengthRange(start, endBefore, options));
      }
      lengthRangeInclusive(startAt, endAt, options = this.validatorOptions) {
        return this.addConstraint(typedArrayLengthRangeInclusive(startAt, endAt, options));
      }
      lengthRangeExclusive(startAfter, endBefore, options = this.validatorOptions) {
        return this.addConstraint(typedArrayLengthRangeExclusive(startAfter, endBefore, options));
      }
      clone() {
        return Reflect.construct(this.constructor, [this.type, this.validatorOptions, this.constraints]);
      }
      handle(value) {
        return TypedArrays[this.type](value) ? Result.ok(value) : Result.err(new ValidationError("s.typedArray()", this.validatorOptions.message ?? `Expected ${aOrAn(this.type)}`, value));
      }
    };
    __name2(_TypedArrayValidator, "TypedArrayValidator");
    TypedArrayValidator = _TypedArrayValidator;
    _Shapes = class _Shapes2 {
      static {
        __name(this, "_Shapes");
      }
      string(options) {
        return new StringValidator(options);
      }
      number(options) {
        return new NumberValidator(options);
      }
      bigint(options) {
        return new BigIntValidator(options);
      }
      boolean(options) {
        return new BooleanValidator(options);
      }
      date(options) {
        return new DateValidator(options);
      }
      object(shape, options) {
        return new ObjectValidator(shape, 0, options);
      }
      undefined(options) {
        return this.literal(void 0, { equalsOptions: options });
      }
      null(options) {
        return this.literal(null, { equalsOptions: options });
      }
      nullish(options) {
        return new NullishValidator(options);
      }
      any(options) {
        return new PassthroughValidator(options);
      }
      unknown(options) {
        return new PassthroughValidator(options);
      }
      never(options) {
        return new NeverValidator(options);
      }
      enum(values, options) {
        return this.union(
          values.map((value) => this.literal(value, { equalsOptions: options })),
          options
        );
      }
      nativeEnum(enumShape, options) {
        return new NativeEnumValidator(enumShape, options);
      }
      literal(value, options) {
        if (value instanceof Date) {
          return this.date(options?.dateOptions).equal(value, options?.equalsOptions);
        }
        return new LiteralValidator(value, options?.equalsOptions);
      }
      instance(expected, options) {
        return new InstanceValidator(expected, options);
      }
      union(validators, options) {
        return new UnionValidator(validators, options);
      }
      array(validator, options) {
        return new ArrayValidator(validator, options);
      }
      typedArray(type = "TypedArray", options) {
        return new TypedArrayValidator(type, options);
      }
      int8Array(options) {
        return this.typedArray("Int8Array", options);
      }
      uint8Array(options) {
        return this.typedArray("Uint8Array", options);
      }
      uint8ClampedArray(options) {
        return this.typedArray("Uint8ClampedArray", options);
      }
      int16Array(options) {
        return this.typedArray("Int16Array", options);
      }
      uint16Array(options) {
        return this.typedArray("Uint16Array", options);
      }
      int32Array(options) {
        return this.typedArray("Int32Array", options);
      }
      uint32Array(options) {
        return this.typedArray("Uint32Array", options);
      }
      float32Array(options) {
        return this.typedArray("Float32Array", options);
      }
      float64Array(options) {
        return this.typedArray("Float64Array", options);
      }
      bigInt64Array(options) {
        return this.typedArray("BigInt64Array", options);
      }
      bigUint64Array(options) {
        return this.typedArray("BigUint64Array", options);
      }
      tuple(validators, options) {
        return new TupleValidator(validators, options);
      }
      set(validator, options) {
        return new SetValidator(validator, options);
      }
      record(validator, options) {
        return new RecordValidator(validator, options);
      }
      map(keyValidator, valueValidator2, options) {
        return new MapValidator(keyValidator, valueValidator2, options);
      }
      lazy(validator, options) {
        return new LazyValidator(validator, options);
      }
    };
    __name2(_Shapes, "Shapes");
    Shapes = _Shapes;
    s3 = new Shapes();
  }
});

// node_modules/@discordjs/formatters/dist/index.mjs
function escapeMarkdown(text, options = {}) {
  const {
    codeBlock: codeBlock2 = true,
    inlineCode: inlineCode2 = true,
    bold: bold2 = true,
    italic: italic2 = true,
    underline: underline2 = true,
    strikethrough: strikethrough2 = true,
    spoiler: spoiler2 = true,
    codeBlockContent = true,
    inlineCodeContent = true,
    escape = true,
    heading: heading2 = false,
    bulletedList = false,
    numberedList = false,
    maskedLink = false
  } = options;
  if (!codeBlockContent) {
    return text.split("```").map((subString, index, array) => {
      if (index % 2 && index !== array.length - 1) return subString;
      return escapeMarkdown(subString, {
        inlineCode: inlineCode2,
        bold: bold2,
        italic: italic2,
        underline: underline2,
        strikethrough: strikethrough2,
        spoiler: spoiler2,
        inlineCodeContent,
        escape,
        heading: heading2,
        bulletedList,
        numberedList,
        maskedLink
      });
    }).join(codeBlock2 ? "\\`\\`\\`" : "```");
  }
  if (!inlineCodeContent) {
    return text.split(/(?<=^|[^`])`(?=[^`]|$)/g).map((subString, index, array) => {
      if (index % 2 && index !== array.length - 1) return subString;
      return escapeMarkdown(subString, {
        codeBlock: codeBlock2,
        bold: bold2,
        italic: italic2,
        underline: underline2,
        strikethrough: strikethrough2,
        spoiler: spoiler2,
        escape,
        heading: heading2,
        bulletedList,
        numberedList,
        maskedLink
      });
    }).join(inlineCode2 ? "\\`" : "`");
  }
  let res = text;
  if (escape) res = escapeEscape(res);
  if (inlineCode2) res = escapeInlineCode(res);
  if (codeBlock2) res = escapeCodeBlock(res);
  if (italic2) res = escapeItalic(res);
  if (bold2) res = escapeBold(res);
  if (underline2) res = escapeUnderline(res);
  if (strikethrough2) res = escapeStrikethrough(res);
  if (spoiler2) res = escapeSpoiler(res);
  if (heading2) res = escapeHeading(res);
  if (bulletedList) res = escapeBulletedList(res);
  if (numberedList) res = escapeNumberedList(res);
  if (maskedLink) res = escapeMaskedLink(res);
  return res;
}
function escapeCodeBlock(text) {
  return text.replaceAll("```", "\\`\\`\\`");
}
function escapeInlineCode(text) {
  return text.replaceAll(/(?<=^|[^`])``?(?=[^`]|$)/g, (match) => match.length === 2 ? "\\`\\`" : "\\`");
}
function escapeItalic(text) {
  let idx = 0;
  const newText = text.replaceAll(
    /(?<=^|[^*])(?<!(?<!<)https?:\/\/\S*|<[^\s:]+:\/[^\s>]*)\*([^*]|\*\*|$)/g,
    (_2, match) => {
      if (match === "**") return ++idx % 2 ? `\\*${match}` : `${match}\\*`;
      return `\\*${match}`;
    }
  );
  idx = 0;
  return newText.replaceAll(
    /(?<=^|[^_])(?<!<a?:.+|(?<!<)https?:\/\/\S*|<[^\s:]:\/[^\s>]*)_(?!:\d+>)([^_]|__|$)/g,
    (_2, match) => {
      if (match === "__") return ++idx % 2 ? `\\_${match}` : `${match}\\_`;
      return `\\_${match}`;
    }
  );
}
function escapeBold(text) {
  let idx = 0;
  return text.replaceAll(/\*\*(\*)?/g, (_2, match) => {
    if (match) return ++idx % 2 ? `${match}\\*\\*` : `\\*\\*${match}`;
    return "\\*\\*";
  });
}
function escapeUnderline(text) {
  let idx = 0;
  return text.replaceAll(/(?<!<a?:.+|https?:\/\/\S+)__(_)?(?!:\d+>)/g, (_2, match) => {
    if (match) return ++idx % 2 ? `${match}\\_\\_` : `\\_\\_${match}`;
    return "\\_\\_";
  });
}
function escapeStrikethrough(text) {
  return text.replaceAll("~~", "\\~\\~");
}
function escapeSpoiler(text) {
  return text.replaceAll("||", "\\|\\|");
}
function escapeEscape(text) {
  return text.replaceAll("\\", "\\\\");
}
function escapeHeading(text) {
  return text.replaceAll(/^( {0,2})([*-] )?( *)(#{1,3} )/gm, "$1$2$3\\$4");
}
function escapeBulletedList(text) {
  return text.replaceAll(/^( *)([*-])( +)/gm, "$1\\$2$3");
}
function escapeNumberedList(text) {
  return text.replaceAll(/^( *\d+)\./gm, "$1\\.");
}
function escapeMaskedLink(text) {
  return text.replaceAll(/\[.+]\(.+\)/gm, "\\$&");
}
function codeBlock(language, content) {
  return content === void 0 ? `\`\`\`
${language}
\`\`\`` : `\`\`\`${language}
${content}
\`\`\``;
}
function inlineCode(content) {
  return `\`${content}\``;
}
function italic(content) {
  return `_${content}_`;
}
function bold(content) {
  return `**${content}**`;
}
function underscore(content) {
  return underline(content);
}
function underline(content) {
  return `__${content}__`;
}
function strikethrough(content) {
  return `~~${content}~~`;
}
function quote(content) {
  return `> ${content}`;
}
function blockQuote(content) {
  return `>>> ${content}`;
}
function hideLinkEmbed(url) {
  return `<${url}>`;
}
function hyperlink(content, url, title) {
  return title ? `[${content}](${url} "${title}")` : `[${content}](${url})`;
}
function spoiler(content) {
  return `||${content}||`;
}
function userMention2(userId) {
  return `<@${userId}>`;
}
function channelMention(channelId) {
  return `<#${channelId}>`;
}
function roleMention(roleId) {
  return `<@&${roleId}>`;
}
function linkedRoleMention(roleId) {
  return `<id:linked-roles:${roleId}>`;
}
function chatInputApplicationCommandMention(commandName, subcommandGroupName, subcommandName, commandId) {
  if (commandId !== void 0) {
    return `</${commandName} ${subcommandGroupName} ${subcommandName}:${commandId}>`;
  }
  if (subcommandName !== void 0) {
    return `</${commandName} ${subcommandGroupName}:${subcommandName}>`;
  }
  return `</${commandName}:${subcommandGroupName}>`;
}
function formatEmoji(emojiIdOrOptions, animated) {
  const options = typeof emojiIdOrOptions === "string" ? {
    id: emojiIdOrOptions,
    animated: animated ?? false
  } : emojiIdOrOptions;
  const { id, animated: isAnimated, name: emojiName } = options;
  return `<${isAnimated ? "a" : ""}:${emojiName ?? "emoji"}:${id}>`;
}
function channelLink(channelId, guildId) {
  return `https://discord.com/channels/${guildId ?? "@me"}/${channelId}`;
}
function messageLink(channelId, messageId, guildId) {
  return `${guildId === void 0 ? channelLink(channelId) : channelLink(channelId, guildId)}/${messageId}`;
}
function heading(content, level) {
  switch (level) {
    case 3:
      return `### ${content}`;
    case 2:
      return `## ${content}`;
    default:
      return `# ${content}`;
  }
}
function listCallback(element, startNumber, depth = 0) {
  if (Array.isArray(element)) {
    return element.map((element2) => listCallback(element2, startNumber, depth + 1)).join("\n");
  }
  return `${"  ".repeat(depth - 1)}${startNumber ? `${startNumber}.` : "-"} ${element}`;
}
function orderedList(list, startNumber = 1) {
  return listCallback(list, Math.max(startNumber, 1));
}
function unorderedList(list) {
  return listCallback(list);
}
function subtext(content) {
  return `-# ${content}`;
}
function time(timeOrSeconds, style) {
  if (typeof timeOrSeconds !== "number") {
    timeOrSeconds = Math.floor((timeOrSeconds?.getTime() ?? Date.now()) / 1e3);
  }
  return typeof style === "string" ? `<t:${timeOrSeconds}:${style}>` : `<t:${timeOrSeconds}>`;
}
function applicationDirectory(applicationId, skuId) {
  const url = `https://discord.com/application-directory/${applicationId}/store`;
  return skuId ? `${url}/${skuId}` : url;
}
function email(email2, headers) {
  if (headers) {
    const searchParams = new URLSearchParams(
      Object.fromEntries(Object.entries(headers).map(([key, value]) => [key.toLowerCase(), value]))
    );
    return `<${email2}?${searchParams.toString()}>`;
  }
  return `<${email2}>`;
}
function phoneNumber(phoneNumber2) {
  if (!phoneNumber2.startsWith("+")) {
    throw new Error('Phone number must start with a "+" sign.');
  }
  return `<${phoneNumber2}>`;
}
var __defProp3, __name3;
var init_dist = __esm({
  "node_modules/@discordjs/formatters/dist/index.mjs"() {
    __defProp3 = Object.defineProperty;
    __name3 = /* @__PURE__ */ __name((target, value) => __defProp3(target, "name", { value, configurable: true }), "__name");
    __name(escapeMarkdown, "escapeMarkdown");
    __name3(escapeMarkdown, "escapeMarkdown");
    __name(escapeCodeBlock, "escapeCodeBlock");
    __name3(escapeCodeBlock, "escapeCodeBlock");
    __name(escapeInlineCode, "escapeInlineCode");
    __name3(escapeInlineCode, "escapeInlineCode");
    __name(escapeItalic, "escapeItalic");
    __name3(escapeItalic, "escapeItalic");
    __name(escapeBold, "escapeBold");
    __name3(escapeBold, "escapeBold");
    __name(escapeUnderline, "escapeUnderline");
    __name3(escapeUnderline, "escapeUnderline");
    __name(escapeStrikethrough, "escapeStrikethrough");
    __name3(escapeStrikethrough, "escapeStrikethrough");
    __name(escapeSpoiler, "escapeSpoiler");
    __name3(escapeSpoiler, "escapeSpoiler");
    __name(escapeEscape, "escapeEscape");
    __name3(escapeEscape, "escapeEscape");
    __name(escapeHeading, "escapeHeading");
    __name3(escapeHeading, "escapeHeading");
    __name(escapeBulletedList, "escapeBulletedList");
    __name3(escapeBulletedList, "escapeBulletedList");
    __name(escapeNumberedList, "escapeNumberedList");
    __name3(escapeNumberedList, "escapeNumberedList");
    __name(escapeMaskedLink, "escapeMaskedLink");
    __name3(escapeMaskedLink, "escapeMaskedLink");
    __name(codeBlock, "codeBlock");
    __name3(codeBlock, "codeBlock");
    __name(inlineCode, "inlineCode");
    __name3(inlineCode, "inlineCode");
    __name(italic, "italic");
    __name3(italic, "italic");
    __name(bold, "bold");
    __name3(bold, "bold");
    __name(underscore, "underscore");
    __name3(underscore, "underscore");
    __name(underline, "underline");
    __name3(underline, "underline");
    __name(strikethrough, "strikethrough");
    __name3(strikethrough, "strikethrough");
    __name(quote, "quote");
    __name3(quote, "quote");
    __name(blockQuote, "blockQuote");
    __name3(blockQuote, "blockQuote");
    __name(hideLinkEmbed, "hideLinkEmbed");
    __name3(hideLinkEmbed, "hideLinkEmbed");
    __name(hyperlink, "hyperlink");
    __name3(hyperlink, "hyperlink");
    __name(spoiler, "spoiler");
    __name3(spoiler, "spoiler");
    __name(userMention2, "userMention");
    __name3(userMention2, "userMention");
    __name(channelMention, "channelMention");
    __name3(channelMention, "channelMention");
    __name(roleMention, "roleMention");
    __name3(roleMention, "roleMention");
    __name(linkedRoleMention, "linkedRoleMention");
    __name3(linkedRoleMention, "linkedRoleMention");
    __name(chatInputApplicationCommandMention, "chatInputApplicationCommandMention");
    __name3(chatInputApplicationCommandMention, "chatInputApplicationCommandMention");
    __name(formatEmoji, "formatEmoji");
    __name3(formatEmoji, "formatEmoji");
    __name(channelLink, "channelLink");
    __name3(channelLink, "channelLink");
    __name(messageLink, "messageLink");
    __name3(messageLink, "messageLink");
    __name(heading, "heading");
    __name3(heading, "heading");
    __name(listCallback, "listCallback");
    __name3(listCallback, "listCallback");
    __name(orderedList, "orderedList");
    __name3(orderedList, "orderedList");
    __name(unorderedList, "unorderedList");
    __name3(unorderedList, "unorderedList");
    __name(subtext, "subtext");
    __name3(subtext, "subtext");
    __name(time, "time");
    __name3(time, "time");
    __name(applicationDirectory, "applicationDirectory");
    __name3(applicationDirectory, "applicationDirectory");
    __name(email, "email");
    __name3(email, "email");
    __name(phoneNumber, "phoneNumber");
    __name3(phoneNumber, "phoneNumber");
  }
});

// node_modules/@discordjs/util/dist/index.mjs
function lazy(cb) {
  let defaultValue;
  return () => defaultValue ??= cb();
}
function* range(range2) {
  let rangeEnd;
  let start = 0;
  let step = 1;
  if (typeof range2 === "number") {
    rangeEnd = range2;
  } else {
    start = range2.start;
    rangeEnd = range2.end;
    step = range2.step ?? 1;
  }
  for (let index = start; index < rangeEnd; index += step) {
    yield index;
  }
}
function calculateShardId(guildId, shardCount) {
  return Number(BigInt(guildId) >> 22n) % shardCount;
}
function shouldUseGlobalFetchAndWebSocket() {
  if (typeof globalThis.process === "undefined") {
    return "fetch" in globalThis && "WebSocket" in globalThis;
  }
  if ("versions" in globalThis.process) {
    return "deno" in globalThis.process.versions || "bun" in globalThis.process.versions;
  }
  return false;
}
function getUserAgentAppendix() {
  if (typeof globalThis.EdgeRuntime !== "undefined") {
    return "Vercel-Edge-Functions";
  }
  if (typeof globalThis.R2 !== "undefined" && typeof globalThis.WebSocketPair !== "undefined") {
    return "Cloudflare-Workers";
  }
  if (typeof globalThis.Netlify !== "undefined") {
    return "Netlify-Edge-Functions";
  }
  if (typeof globalThis.process !== "object") {
    if (typeof globalThis.navigator === "object") {
      return globalThis.navigator.userAgent;
    }
    return "UnknownEnvironment";
  }
  if ("versions" in globalThis.process) {
    if ("deno" in globalThis.process.versions) {
      return `Deno/${globalThis.process.versions.deno}`;
    }
    if ("bun" in globalThis.process.versions) {
      return `Bun/${globalThis.process.versions.bun}`;
    }
    if ("node" in globalThis.process.versions) {
      return `Node.js/${globalThis.process.versions.node}`;
    }
  }
  return "UnknownEnvironment";
}
function polyfillDispose() {
  Symbol.dispose ??= /* @__PURE__ */ Symbol("Symbol.dispose");
  Symbol.asyncDispose ??= /* @__PURE__ */ Symbol("Symbol.asyncDispose");
}
function isJSONEncodable(maybeEncodable) {
  return maybeEncodable !== null && typeof maybeEncodable === "object" && "toJSON" in maybeEncodable;
}
function isEquatable(maybeEquatable) {
  return maybeEquatable !== null && typeof maybeEquatable === "object" && "equals" in maybeEquatable;
}
var __defProp4, __name4, GatewayRateLimitError;
var init_dist2 = __esm({
  "node_modules/@discordjs/util/dist/index.mjs"() {
    __defProp4 = Object.defineProperty;
    __name4 = /* @__PURE__ */ __name((target, value) => __defProp4(target, "name", { value, configurable: true }), "__name");
    __name(lazy, "lazy");
    __name4(lazy, "lazy");
    __name(range, "range");
    __name4(range, "range");
    __name(calculateShardId, "calculateShardId");
    __name4(calculateShardId, "calculateShardId");
    __name(shouldUseGlobalFetchAndWebSocket, "shouldUseGlobalFetchAndWebSocket");
    __name4(shouldUseGlobalFetchAndWebSocket, "shouldUseGlobalFetchAndWebSocket");
    __name(getUserAgentAppendix, "getUserAgentAppendix");
    __name4(getUserAgentAppendix, "getUserAgentAppendix");
    __name(polyfillDispose, "polyfillDispose");
    __name4(polyfillDispose, "polyfillDispose");
    __name(isJSONEncodable, "isJSONEncodable");
    __name4(isJSONEncodable, "isJSONEncodable");
    __name(isEquatable, "isEquatable");
    __name4(isEquatable, "isEquatable");
    GatewayRateLimitError = class _GatewayRateLimitError extends Error {
      static {
        __name(this, "_GatewayRateLimitError");
      }
      constructor(data, payload) {
        super(`Request with opcode ${data.opcode} was rate limited. Retry after ${data.retry_after} seconds.`);
        this.data = data;
        this.payload = payload;
      }
      static {
        __name4(this, "GatewayRateLimitError");
      }
      name = _GatewayRateLimitError.name;
    };
  }
});

// node_modules/fast-deep-equal/index.js
var require_fast_deep_equal = __commonJS({
  "node_modules/fast-deep-equal/index.js"(exports, module) {
    "use strict";
    module.exports = /* @__PURE__ */ __name(function equal2(a3, b2) {
      if (a3 === b2) return true;
      if (a3 && b2 && typeof a3 == "object" && typeof b2 == "object") {
        if (a3.constructor !== b2.constructor) return false;
        var length, i3, keys;
        if (Array.isArray(a3)) {
          length = a3.length;
          if (length != b2.length) return false;
          for (i3 = length; i3-- !== 0; )
            if (!equal2(a3[i3], b2[i3])) return false;
          return true;
        }
        if (a3.constructor === RegExp) return a3.source === b2.source && a3.flags === b2.flags;
        if (a3.valueOf !== Object.prototype.valueOf) return a3.valueOf() === b2.valueOf();
        if (a3.toString !== Object.prototype.toString) return a3.toString() === b2.toString();
        keys = Object.keys(a3);
        length = keys.length;
        if (length !== Object.keys(b2).length) return false;
        for (i3 = length; i3-- !== 0; )
          if (!Object.prototype.hasOwnProperty.call(b2, keys[i3])) return false;
        for (i3 = length; i3-- !== 0; ) {
          var key = keys[i3];
          if (!equal2(a3[key], b2[key])) return false;
        }
        return true;
      }
      return a3 !== a3 && b2 !== b2;
    }, "equal");
  }
});

// node_modules/ts-mixer/dist/esm/index.js
function Mixin(...constructors) {
  var _a, _b, _c;
  const prototypes = constructors.map((constructor) => constructor.prototype);
  const initFunctionName = settings.initFunction;
  if (initFunctionName !== null) {
    const initFunctions = prototypes.map((proto) => proto[initFunctionName]).filter((func) => typeof func === "function");
    const combinedInitFunction = /* @__PURE__ */ __name(function(...args) {
      for (let initFunction of initFunctions)
        initFunction.apply(this, args);
    }, "combinedInitFunction");
    const extraProto = { [initFunctionName]: combinedInitFunction };
    prototypes.push(extraProto);
  }
  function MixedClass(...args) {
    for (const constructor of constructors)
      copyProps(this, new constructor(...args));
    if (initFunctionName !== null && typeof this[initFunctionName] === "function")
      this[initFunctionName].apply(this, args);
  }
  __name(MixedClass, "MixedClass");
  MixedClass.prototype = settings.prototypeStrategy === "copy" ? hardMixProtos(prototypes, MixedClass) : softMixProtos(prototypes, MixedClass);
  Object.setPrototypeOf(MixedClass, settings.staticsStrategy === "copy" ? hardMixProtos(constructors, null, ["prototype"]) : proxyMix(constructors, Function.prototype));
  let DecoratedMixedClass = MixedClass;
  if (settings.decoratorInheritance !== "none") {
    const classDecorators = settings.decoratorInheritance === "deep" ? deepDecoratorSearch(...constructors) : directDecoratorSearch(...constructors);
    for (let decorator of (_a = classDecorators === null || classDecorators === void 0 ? void 0 : classDecorators.class) !== null && _a !== void 0 ? _a : []) {
      const result = decorator(DecoratedMixedClass);
      if (result) {
        DecoratedMixedClass = result;
      }
    }
    applyPropAndMethodDecorators((_b = classDecorators === null || classDecorators === void 0 ? void 0 : classDecorators.static) !== null && _b !== void 0 ? _b : {}, DecoratedMixedClass);
    applyPropAndMethodDecorators((_c = classDecorators === null || classDecorators === void 0 ? void 0 : classDecorators.instance) !== null && _c !== void 0 ? _c : {}, DecoratedMixedClass.prototype);
  }
  registerMixins(DecoratedMixedClass, constructors);
  return DecoratedMixedClass;
}
var copyProps, protoChain, nearestCommonProto, hardMixProtos, unique, getIngredientWithProp, proxyMix, softMixProtos, settings, mixins, getMixinsForClass, registerMixins, mergeObjectsOfDecorators, mergePropertyAndMethodDecorators, mergeDecorators, decorators, findAllConstituentClasses, deepDecoratorSearch, directDecoratorSearch, getDecoratorsForClass, applyPropAndMethodDecorators, mix;
var init_esm2 = __esm({
  "node_modules/ts-mixer/dist/esm/index.js"() {
    copyProps = /* @__PURE__ */ __name((dest, src, exclude = []) => {
      const props = Object.getOwnPropertyDescriptors(src);
      for (let prop of exclude)
        delete props[prop];
      Object.defineProperties(dest, props);
    }, "copyProps");
    protoChain = /* @__PURE__ */ __name((obj, currentChain = [obj]) => {
      const proto = Object.getPrototypeOf(obj);
      if (proto === null)
        return currentChain;
      return protoChain(proto, [...currentChain, proto]);
    }, "protoChain");
    nearestCommonProto = /* @__PURE__ */ __name((...objs) => {
      if (objs.length === 0)
        return void 0;
      let commonProto = void 0;
      const protoChains = objs.map((obj) => protoChain(obj));
      while (protoChains.every((protoChain2) => protoChain2.length > 0)) {
        const protos = protoChains.map((protoChain2) => protoChain2.pop());
        const potentialCommonProto = protos[0];
        if (protos.every((proto) => proto === potentialCommonProto))
          commonProto = potentialCommonProto;
        else
          break;
      }
      return commonProto;
    }, "nearestCommonProto");
    hardMixProtos = /* @__PURE__ */ __name((ingredients, constructor, exclude = []) => {
      var _a;
      const base = (_a = nearestCommonProto(...ingredients)) !== null && _a !== void 0 ? _a : Object.prototype;
      const mixedProto = Object.create(base);
      const visitedProtos = protoChain(base);
      for (let prototype of ingredients) {
        let protos = protoChain(prototype);
        for (let i3 = protos.length - 1; i3 >= 0; i3--) {
          let newProto = protos[i3];
          if (visitedProtos.indexOf(newProto) === -1) {
            copyProps(mixedProto, newProto, ["constructor", ...exclude]);
            visitedProtos.push(newProto);
          }
        }
      }
      mixedProto.constructor = constructor;
      return mixedProto;
    }, "hardMixProtos");
    unique = /* @__PURE__ */ __name((arr) => arr.filter((e3, i3) => arr.indexOf(e3) == i3), "unique");
    getIngredientWithProp = /* @__PURE__ */ __name((prop, ingredients) => {
      const protoChains = ingredients.map((ingredient) => protoChain(ingredient));
      let protoDepth = 0;
      let protosAreLeftToSearch = true;
      while (protosAreLeftToSearch) {
        protosAreLeftToSearch = false;
        for (let i3 = ingredients.length - 1; i3 >= 0; i3--) {
          const searchTarget = protoChains[i3][protoDepth];
          if (searchTarget !== void 0 && searchTarget !== null) {
            protosAreLeftToSearch = true;
            if (Object.getOwnPropertyDescriptor(searchTarget, prop) != void 0) {
              return protoChains[i3][0];
            }
          }
        }
        protoDepth++;
      }
      return void 0;
    }, "getIngredientWithProp");
    proxyMix = /* @__PURE__ */ __name((ingredients, prototype = Object.prototype) => new Proxy({}, {
      getPrototypeOf() {
        return prototype;
      },
      setPrototypeOf() {
        throw Error("Cannot set prototype of Proxies created by ts-mixer");
      },
      getOwnPropertyDescriptor(_2, prop) {
        return Object.getOwnPropertyDescriptor(getIngredientWithProp(prop, ingredients) || {}, prop);
      },
      defineProperty() {
        throw new Error("Cannot define new properties on Proxies created by ts-mixer");
      },
      has(_2, prop) {
        return getIngredientWithProp(prop, ingredients) !== void 0 || prototype[prop] !== void 0;
      },
      get(_2, prop) {
        return (getIngredientWithProp(prop, ingredients) || prototype)[prop];
      },
      set(_2, prop, val) {
        const ingredientWithProp = getIngredientWithProp(prop, ingredients);
        if (ingredientWithProp === void 0)
          throw new Error("Cannot set new properties on Proxies created by ts-mixer");
        ingredientWithProp[prop] = val;
        return true;
      },
      deleteProperty() {
        throw new Error("Cannot delete properties on Proxies created by ts-mixer");
      },
      ownKeys() {
        return ingredients.map(Object.getOwnPropertyNames).reduce((prev, curr) => curr.concat(prev.filter((key) => curr.indexOf(key) < 0)));
      }
    }), "proxyMix");
    softMixProtos = /* @__PURE__ */ __name((ingredients, constructor) => proxyMix([...ingredients, { constructor }]), "softMixProtos");
    settings = {
      initFunction: null,
      staticsStrategy: "copy",
      prototypeStrategy: "copy",
      decoratorInheritance: "deep"
    };
    mixins = /* @__PURE__ */ new WeakMap();
    getMixinsForClass = /* @__PURE__ */ __name((clazz) => mixins.get(clazz), "getMixinsForClass");
    registerMixins = /* @__PURE__ */ __name((mixedClass, constituents) => mixins.set(mixedClass, constituents), "registerMixins");
    mergeObjectsOfDecorators = /* @__PURE__ */ __name((o1, o22) => {
      var _a, _b;
      const allKeys = unique([...Object.getOwnPropertyNames(o1), ...Object.getOwnPropertyNames(o22)]);
      const mergedObject = {};
      for (let key of allKeys)
        mergedObject[key] = unique([...(_a = o1 === null || o1 === void 0 ? void 0 : o1[key]) !== null && _a !== void 0 ? _a : [], ...(_b = o22 === null || o22 === void 0 ? void 0 : o22[key]) !== null && _b !== void 0 ? _b : []]);
      return mergedObject;
    }, "mergeObjectsOfDecorators");
    mergePropertyAndMethodDecorators = /* @__PURE__ */ __name((d1, d22) => {
      var _a, _b, _c, _d;
      return {
        property: mergeObjectsOfDecorators((_a = d1 === null || d1 === void 0 ? void 0 : d1.property) !== null && _a !== void 0 ? _a : {}, (_b = d22 === null || d22 === void 0 ? void 0 : d22.property) !== null && _b !== void 0 ? _b : {}),
        method: mergeObjectsOfDecorators((_c = d1 === null || d1 === void 0 ? void 0 : d1.method) !== null && _c !== void 0 ? _c : {}, (_d = d22 === null || d22 === void 0 ? void 0 : d22.method) !== null && _d !== void 0 ? _d : {})
      };
    }, "mergePropertyAndMethodDecorators");
    mergeDecorators = /* @__PURE__ */ __name((d1, d22) => {
      var _a, _b, _c, _d, _e, _f;
      return {
        class: unique([...(_a = d1 === null || d1 === void 0 ? void 0 : d1.class) !== null && _a !== void 0 ? _a : [], ...(_b = d22 === null || d22 === void 0 ? void 0 : d22.class) !== null && _b !== void 0 ? _b : []]),
        static: mergePropertyAndMethodDecorators((_c = d1 === null || d1 === void 0 ? void 0 : d1.static) !== null && _c !== void 0 ? _c : {}, (_d = d22 === null || d22 === void 0 ? void 0 : d22.static) !== null && _d !== void 0 ? _d : {}),
        instance: mergePropertyAndMethodDecorators((_e = d1 === null || d1 === void 0 ? void 0 : d1.instance) !== null && _e !== void 0 ? _e : {}, (_f = d22 === null || d22 === void 0 ? void 0 : d22.instance) !== null && _f !== void 0 ? _f : {})
      };
    }, "mergeDecorators");
    decorators = /* @__PURE__ */ new Map();
    findAllConstituentClasses = /* @__PURE__ */ __name((...classes) => {
      var _a;
      const allClasses = /* @__PURE__ */ new Set();
      const frontier = /* @__PURE__ */ new Set([...classes]);
      while (frontier.size > 0) {
        for (let clazz of frontier) {
          const protoChainClasses = protoChain(clazz.prototype).map((proto) => proto.constructor);
          const mixinClasses = (_a = getMixinsForClass(clazz)) !== null && _a !== void 0 ? _a : [];
          const potentiallyNewClasses = [...protoChainClasses, ...mixinClasses];
          const newClasses = potentiallyNewClasses.filter((c3) => !allClasses.has(c3));
          for (let newClass of newClasses)
            frontier.add(newClass);
          allClasses.add(clazz);
          frontier.delete(clazz);
        }
      }
      return [...allClasses];
    }, "findAllConstituentClasses");
    deepDecoratorSearch = /* @__PURE__ */ __name((...classes) => {
      const decoratorsForClassChain = findAllConstituentClasses(...classes).map((clazz) => decorators.get(clazz)).filter((decorators2) => !!decorators2);
      if (decoratorsForClassChain.length == 0)
        return {};
      if (decoratorsForClassChain.length == 1)
        return decoratorsForClassChain[0];
      return decoratorsForClassChain.reduce((d1, d22) => mergeDecorators(d1, d22));
    }, "deepDecoratorSearch");
    directDecoratorSearch = /* @__PURE__ */ __name((...classes) => {
      const classDecorators = classes.map((clazz) => getDecoratorsForClass(clazz));
      if (classDecorators.length === 0)
        return {};
      if (classDecorators.length === 1)
        return classDecorators[0];
      return classDecorators.reduce((d1, d22) => mergeDecorators(d1, d22));
    }, "directDecoratorSearch");
    getDecoratorsForClass = /* @__PURE__ */ __name((clazz) => {
      let decoratorsForClass = decorators.get(clazz);
      if (!decoratorsForClass) {
        decoratorsForClass = {};
        decorators.set(clazz, decoratorsForClass);
      }
      return decoratorsForClass;
    }, "getDecoratorsForClass");
    __name(Mixin, "Mixin");
    applyPropAndMethodDecorators = /* @__PURE__ */ __name((propAndMethodDecorators, target) => {
      const propDecorators = propAndMethodDecorators.property;
      const methodDecorators = propAndMethodDecorators.method;
      if (propDecorators)
        for (let key in propDecorators)
          for (let decorator of propDecorators[key])
            decorator(target, key);
      if (methodDecorators)
        for (let key in methodDecorators)
          for (let decorator of methodDecorators[key])
            decorator(target, key, Object.getOwnPropertyDescriptor(target, key));
    }, "applyPropAndMethodDecorators");
    mix = /* @__PURE__ */ __name((...ingredients) => (decoratedClass) => {
      const mixedClass = Mixin(...ingredients.concat([decoratedClass]));
      Object.defineProperty(mixedClass, "name", {
        value: decoratedClass.name,
        writable: false
      });
      return mixedClass;
    }, "mix");
  }
});

// node_modules/@discordjs/builders/dist/index.mjs
function enableValidators() {
  return validate = true;
}
function disableValidators() {
  return validate = false;
}
function isValidationEnabled() {
  return validate;
}
function validateFieldLength(amountAdding, fields) {
  fieldLengthPredicate.parse((fields?.length ?? 0) + amountAdding);
}
function normalizeArray(arr) {
  if (Array.isArray(arr[0])) return [...arr[0]];
  return arr;
}
function validateRequiredSelectMenuParameters(options, customId2) {
  customIdValidator.parse(customId2);
  optionsValidator.parse(options);
}
function validateRequiredSelectMenuOptionParameters(label, value) {
  labelValueDescriptionValidator.parse(label);
  labelValueDescriptionValidator.parse(value);
}
function validateRequiredButtonParameters(style, label, emoji2, customId2, skuId, url) {
  if (style === ButtonStyle.Premium) {
    if (!skuId) {
      throw new RangeError("Premium buttons must have an SKU id.");
    }
    if (customId2 || label || url || emoji2) {
      throw new RangeError("Premium buttons cannot have a custom id, label, URL, or emoji.");
    }
  } else {
    if (skuId) {
      throw new RangeError("Non-premium buttons must not have an SKU id.");
    }
    if (url && customId2) {
      throw new RangeError("URL and custom id are mutually exclusive.");
    }
    if (!label && !emoji2) {
      throw new RangeError("Non-premium buttons must have a label and/or an emoji.");
    }
    if (style === ButtonStyle.Link) {
      if (!url) {
        throw new RangeError("Link buttons must have a URL.");
      }
    } else if (url) {
      throw new RangeError("Non-premium and non-link buttons cannot have a URL.");
    }
  }
}
function validateRequiredParameters(customId2, style) {
  customIdValidator.parse(customId2);
  textInputStyleValidator.parse(style);
}
function assertReturnOfBuilder(input, ExpectedInstanceOf) {
  s3.instance(ExpectedInstanceOf).setValidationEnabled(isValidationEnabled).parse(input);
}
function validateComponentArray(input, min, max, ExpectedInstanceOf) {
  (ExpectedInstanceOf ? s3.instance(ExpectedInstanceOf) : s3.instance(ComponentBuilder)).array().lengthGreaterThanOrEqual(min).lengthLessThanOrEqual(max).setValidationEnabled(isValidationEnabled).parse(input);
}
function createComponentBuilder(data) {
  if (data instanceof ComponentBuilder) {
    return data;
  }
  switch (data.type) {
    case ComponentType.ActionRow:
      return new ActionRowBuilder(data);
    case ComponentType.Button:
      return new ButtonBuilder(data);
    case ComponentType.StringSelect:
      return new StringSelectMenuBuilder(data);
    case ComponentType.TextInput:
      return new TextInputBuilder(data);
    case ComponentType.UserSelect:
      return new UserSelectMenuBuilder(data);
    case ComponentType.RoleSelect:
      return new RoleSelectMenuBuilder(data);
    case ComponentType.MentionableSelect:
      return new MentionableSelectMenuBuilder(data);
    case ComponentType.ChannelSelect:
      return new ChannelSelectMenuBuilder(data);
    case ComponentType.File:
      return new FileBuilder(data);
    case ComponentType.Container:
      return new ContainerBuilder(data);
    case ComponentType.Section:
      return new SectionBuilder(data);
    case ComponentType.Separator:
      return new SeparatorBuilder(data);
    case ComponentType.TextDisplay:
      return new TextDisplayBuilder(data);
    case ComponentType.Thumbnail:
      return new ThumbnailBuilder(data);
    case ComponentType.MediaGallery:
      return new MediaGalleryBuilder(data);
    case ComponentType.Label:
      return new LabelBuilder(data);
    case ComponentType.FileUpload:
      return new FileUploadBuilder(data);
    case ComponentType.Checkbox:
      return new CheckboxBuilder(data);
    case ComponentType.CheckboxGroup:
      return new CheckboxGroupBuilder(data);
    case ComponentType.RadioGroup:
      return new RadioGroupBuilder(data);
    default:
      throw new Error(`Cannot properly serialize component type: ${data.type}`);
  }
}
function isBuilder(builder, Constructor) {
  return builder instanceof Constructor;
}
function resolveBuilder(builder, Constructor) {
  if (isBuilder(builder, Constructor)) {
    return builder;
  }
  if (typeof builder === "function") {
    return builder(new Constructor());
  }
  return new Constructor(builder);
}
function validateRequiredParameters2(customId2, title, components6) {
  customIdValidator.parse(customId2);
  titleValidator.parse(title);
  componentsValidator.parse(components6);
}
function validateName(name) {
  namePredicate.parse(name);
}
function validateDescription(description) {
  descriptionPredicate3.parse(description);
}
function validateLocale(locale) {
  return localePredicate.parse(locale);
}
function validateMaxOptionsLength(options) {
  maxArrayLengthPredicate.parse(options);
}
function validateRequiredParameters3(name, description, options) {
  validateName(name);
  validateDescription(description);
  validateMaxOptionsLength(options);
}
function validateDefaultPermission(value) {
  booleanPredicate.parse(value);
}
function validateRequired(required) {
  booleanPredicate.parse(required);
}
function validateChoicesLength(amountAdding, choices2) {
  choicesLengthPredicate.parse((choices2?.length ?? 0) + amountAdding);
}
function assertReturnOfBuilder2(input, ExpectedInstanceOf) {
  s3.instance(ExpectedInstanceOf).parse(input);
}
function validateLocalizationMap(value) {
  localizationMapPredicate.parse(value);
}
function validateDMPermission(value) {
  dmPermissionPredicate.parse(value);
}
function validateDefaultMemberPermissions(permissions) {
  return memberPermissionPredicate.parse(permissions);
}
function validateNSFW(value) {
  booleanPredicate.parse(value);
}
function validateDefaultPermission2(value) {
  booleanPredicate3.parse(value);
}
function validateName2(name) {
  namePredicate2.parse(name);
}
function validateType(type) {
  typePredicate.parse(type);
}
function validateRequiredParameters4(name, type) {
  validateName2(name);
  validateType(type);
}
function validateDMPermission2(value) {
  dmPermissionPredicate2.parse(value);
}
function validateDefaultMemberPermissions2(permissions) {
  return memberPermissionPredicate2.parse(permissions);
}
function embedLength(data) {
  return (data.title?.length ?? 0) + (data.description?.length ?? 0) + (data.fields?.reduce((prev, curr) => prev + curr.name.length + curr.value.length, 0) ?? 0) + (data.footer?.text.length ?? 0) + (data.author?.name.length ?? 0);
}
var import_fast_deep_equal, __defProp5, __getOwnPropDesc2, __name5, __export2, __decorateClass, Assertions_exports, validate, fieldNamePredicate, fieldValuePredicate, fieldInlinePredicate, embedFieldPredicate, embedFieldsArrayPredicate, fieldLengthPredicate, authorNamePredicate, imageURLPredicate, urlPredicate, embedAuthorPredicate, RGBPredicate, colorPredicate, descriptionPredicate, footerTextPredicate, embedFooterPredicate, timestampPredicate, titlePredicate, EmbedBuilder, Assertions_exports2, StringSelectMenuOptionBuilder, idValidator, customIdValidator, emojiValidator, disabledValidator, buttonLabelValidator, buttonStyleValidator, placeholderValidator, minMaxValidator, labelValueDescriptionValidator, jsonOptionValidator, optionValidator, optionsValidator, optionsLengthValidator, defaultValidator, channelTypesValidator, urlValidator, ComponentBuilder, ButtonBuilder, Assertions_exports3, checkboxPredicate, checkboxGroupOptionPredicate, checkboxGroupPredicate, radioGroupOptionPredicate, radioGroupPredicate, CheckboxBuilder, CheckboxGroupOptionBuilder, CheckboxGroupBuilder, RadioGroupOptionBuilder, RadioGroupBuilder, Assertions_exports4, fileUploadTypesValidator, fileUploadPredicate, FileUploadBuilder, Assertions_exports5, textInputStyleValidator, minLengthValidator, maxLengthValidator, requiredValidator, valueValidator, placeholderValidator2, labelValidator, textInputPredicate, BaseSelectMenuBuilder, ChannelSelectMenuBuilder, MentionableSelectMenuBuilder, RoleSelectMenuBuilder, Assertions_exports6, selectMenuBasePredicate, selectMenuChannelPredicate, selectMenuMentionablePredicate, selectMenuRolePredicate, selectMenuUserPredicate, selectMenuStringOptionPredicate, selectMenuStringPredicate, StringSelectMenuBuilder, UserSelectMenuBuilder, TextInputBuilder, Assertions_exports7, labelPredicate, LabelBuilder, Assertions_exports8, ThumbnailBuilder, unfurledMediaItemPredicate, descriptionPredicate2, filePredicate, spoilerPredicate, dividerPredicate, spacingPredicate, textDisplayContentPredicate, accessoryPredicate, containerColorPredicate, FileBuilder, SeparatorBuilder, TextDisplayBuilder, ContainerBuilder, MediaGalleryItemBuilder, MediaGalleryBuilder, SectionBuilder, ActionRowBuilder, Assertions_exports9, titleValidator, componentsValidator, ModalBuilder, Assertions_exports10, namePredicate, descriptionPredicate3, localePredicate, maxArrayLengthPredicate, booleanPredicate, choicesLengthPredicate, localizationMapPredicate, dmPermissionPredicate, memberPermissionPredicate, contextsPredicate, integrationTypesPredicate, SharedNameAndDescription, SharedSlashCommand, ApplicationCommandOptionBase, SlashCommandAttachmentOption, SlashCommandBooleanOption, allowedChannelTypes, channelTypesPredicate, ApplicationCommandOptionChannelTypesMixin, SlashCommandChannelOption, ApplicationCommandNumericOptionMinMaxValueMixin, booleanPredicate2, ApplicationCommandOptionWithAutocompleteMixin, stringPredicate, numberPredicate, choicesPredicate, ApplicationCommandOptionWithChoicesMixin, numberValidator, SlashCommandIntegerOption, SlashCommandMentionableOption, numberValidator2, SlashCommandNumberOption, SlashCommandRoleOption, minLengthValidator2, maxLengthValidator2, SlashCommandStringOption, SlashCommandUserOption, SharedSlashCommandOptions, SlashCommandSubcommandGroupBuilder, SlashCommandSubcommandBuilder, SharedSlashCommandSubcommands, SlashCommandBuilder, Assertions_exports11, namePredicate2, typePredicate, booleanPredicate3, dmPermissionPredicate2, memberPermissionPredicate2, contextsPredicate2, integrationTypesPredicate2, ContextMenuCommandBuilder;
var init_dist3 = __esm({
  "node_modules/@discordjs/builders/dist/index.mjs"() {
    init_esm();
    init_dist();
    init_esm();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_esm();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_esm();
    init_v10();
    init_esm();
    init_v10();
    init_v10();
    init_esm();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_esm();
    init_v10();
    init_v10();
    init_dist2();
    init_v10();
    import_fast_deep_equal = __toESM(require_fast_deep_equal(), 1);
    init_esm();
    init_v10();
    init_v10();
    init_esm();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_esm();
    init_esm();
    init_v10();
    init_esm2();
    init_v10();
    init_v10();
    init_v10();
    init_v10();
    init_esm2();
    init_esm();
    init_v10();
    init_esm();
    init_v10();
    init_esm2();
    init_esm();
    init_esm();
    init_v10();
    init_v10();
    init_esm();
    init_v10();
    init_esm2();
    init_v10();
    init_esm();
    init_v10();
    init_esm2();
    init_v10();
    init_v10();
    init_esm2();
    init_esm();
    init_v10();
    __defProp5 = Object.defineProperty;
    __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    __name5 = /* @__PURE__ */ __name((target, value) => __defProp5(target, "name", { value, configurable: true }), "__name");
    __export2 = /* @__PURE__ */ __name((target, all) => {
      for (var name in all)
        __defProp5(target, name, { get: all[name], enumerable: true });
    }, "__export");
    __decorateClass = /* @__PURE__ */ __name((decorators2, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc2(target, key) : target;
      for (var i3 = decorators2.length - 1, decorator; i3 >= 0; i3--)
        if (decorator = decorators2[i3])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result) __defProp5(target, key, result);
      return result;
    }, "__decorateClass");
    Assertions_exports = {};
    __export2(Assertions_exports, {
      RGBPredicate: /* @__PURE__ */ __name(() => RGBPredicate, "RGBPredicate"),
      authorNamePredicate: /* @__PURE__ */ __name(() => authorNamePredicate, "authorNamePredicate"),
      colorPredicate: /* @__PURE__ */ __name(() => colorPredicate, "colorPredicate"),
      descriptionPredicate: /* @__PURE__ */ __name(() => descriptionPredicate, "descriptionPredicate"),
      embedAuthorPredicate: /* @__PURE__ */ __name(() => embedAuthorPredicate, "embedAuthorPredicate"),
      embedFieldPredicate: /* @__PURE__ */ __name(() => embedFieldPredicate, "embedFieldPredicate"),
      embedFieldsArrayPredicate: /* @__PURE__ */ __name(() => embedFieldsArrayPredicate, "embedFieldsArrayPredicate"),
      embedFooterPredicate: /* @__PURE__ */ __name(() => embedFooterPredicate, "embedFooterPredicate"),
      fieldInlinePredicate: /* @__PURE__ */ __name(() => fieldInlinePredicate, "fieldInlinePredicate"),
      fieldLengthPredicate: /* @__PURE__ */ __name(() => fieldLengthPredicate, "fieldLengthPredicate"),
      fieldNamePredicate: /* @__PURE__ */ __name(() => fieldNamePredicate, "fieldNamePredicate"),
      fieldValuePredicate: /* @__PURE__ */ __name(() => fieldValuePredicate, "fieldValuePredicate"),
      footerTextPredicate: /* @__PURE__ */ __name(() => footerTextPredicate, "footerTextPredicate"),
      imageURLPredicate: /* @__PURE__ */ __name(() => imageURLPredicate, "imageURLPredicate"),
      timestampPredicate: /* @__PURE__ */ __name(() => timestampPredicate, "timestampPredicate"),
      titlePredicate: /* @__PURE__ */ __name(() => titlePredicate, "titlePredicate"),
      urlPredicate: /* @__PURE__ */ __name(() => urlPredicate, "urlPredicate"),
      validateFieldLength: /* @__PURE__ */ __name(() => validateFieldLength, "validateFieldLength")
    });
    validate = true;
    __name(enableValidators, "enableValidators");
    __name5(enableValidators, "enableValidators");
    __name(disableValidators, "disableValidators");
    __name5(disableValidators, "disableValidators");
    __name(isValidationEnabled, "isValidationEnabled");
    __name5(isValidationEnabled, "isValidationEnabled");
    fieldNamePredicate = s3.string().lengthLessThanOrEqual(256).setValidationEnabled(isValidationEnabled);
    fieldValuePredicate = s3.string().lengthLessThanOrEqual(1024).setValidationEnabled(isValidationEnabled);
    fieldInlinePredicate = s3.boolean().optional();
    embedFieldPredicate = s3.object({
      name: fieldNamePredicate,
      value: fieldValuePredicate,
      inline: fieldInlinePredicate
    }).setValidationEnabled(isValidationEnabled);
    embedFieldsArrayPredicate = embedFieldPredicate.array().setValidationEnabled(isValidationEnabled);
    fieldLengthPredicate = s3.number().lessThanOrEqual(25).setValidationEnabled(isValidationEnabled);
    __name(validateFieldLength, "validateFieldLength");
    __name5(validateFieldLength, "validateFieldLength");
    authorNamePredicate = fieldNamePredicate.lengthGreaterThanOrEqual(1).nullable().setValidationEnabled(isValidationEnabled);
    imageURLPredicate = s3.string().url({
      allowedProtocols: ["http:", "https:", "attachment:"]
    }).nullish().setValidationEnabled(isValidationEnabled);
    urlPredicate = s3.string().url({
      allowedProtocols: ["http:", "https:"]
    }).nullish().setValidationEnabled(isValidationEnabled);
    embedAuthorPredicate = s3.object({
      name: authorNamePredicate,
      iconURL: imageURLPredicate,
      url: urlPredicate
    }).setValidationEnabled(isValidationEnabled);
    RGBPredicate = s3.number().int().greaterThanOrEqual(0).lessThanOrEqual(255).setValidationEnabled(isValidationEnabled);
    colorPredicate = s3.number().int().greaterThanOrEqual(0).lessThanOrEqual(16777215).or(s3.tuple([RGBPredicate, RGBPredicate, RGBPredicate])).nullable().setValidationEnabled(isValidationEnabled);
    descriptionPredicate = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(4096).nullable().setValidationEnabled(isValidationEnabled);
    footerTextPredicate = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(2048).nullable().setValidationEnabled(isValidationEnabled);
    embedFooterPredicate = s3.object({
      text: footerTextPredicate,
      iconURL: imageURLPredicate
    }).setValidationEnabled(isValidationEnabled);
    timestampPredicate = s3.union([s3.number(), s3.date()]).nullable().setValidationEnabled(isValidationEnabled);
    titlePredicate = fieldNamePredicate.lengthGreaterThanOrEqual(1).nullable().setValidationEnabled(isValidationEnabled);
    __name(normalizeArray, "normalizeArray");
    __name5(normalizeArray, "normalizeArray");
    EmbedBuilder = class {
      static {
        __name(this, "EmbedBuilder");
      }
      static {
        __name5(this, "EmbedBuilder");
      }
      /**
       * The API data associated with this embed.
       */
      data;
      /**
       * Creates a new embed from API data.
       *
       * @param data - The API data to create this embed with
       */
      constructor(data = {}) {
        this.data = { ...data };
        if (data.timestamp) this.data.timestamp = new Date(data.timestamp).toISOString();
      }
      /**
       * Appends fields to the embed.
       *
       * @remarks
       * This method accepts either an array of fields or a variable number of field parameters.
       * The maximum amount of fields that can be added is 25.
       * @example
       * Using an array:
       * ```ts
       * const fields: APIEmbedField[] = ...;
       * const embed = new EmbedBuilder()
       * 	.addFields(fields);
       * ```
       * @example
       * Using rest parameters (variadic):
       * ```ts
       * const embed = new EmbedBuilder()
       * 	.addFields(
       * 		{ name: 'Field 1', value: 'Value 1' },
       * 		{ name: 'Field 2', value: 'Value 2' },
       * 	);
       * ```
       * @param fields - The fields to add
       */
      addFields(...fields) {
        const normalizedFields = normalizeArray(fields);
        validateFieldLength(normalizedFields.length, this.data.fields);
        embedFieldsArrayPredicate.parse(normalizedFields);
        if (this.data.fields) this.data.fields.push(...normalizedFields);
        else this.data.fields = normalizedFields;
        return this;
      }
      /**
       * Removes, replaces, or inserts fields for this embed.
       *
       * @remarks
       * This method behaves similarly
       * to {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/splice | Array.prototype.splice()}.
       * The maximum amount of fields that can be added is 25.
       *
       * It's useful for modifying and adjusting order of the already-existing fields of an embed.
       * @example
       * Remove the first field:
       * ```ts
       * embed.spliceFields(0, 1);
       * ```
       * @example
       * Remove the first n fields:
       * ```ts
       * const n = 4;
       * embed.spliceFields(0, n);
       * ```
       * @example
       * Remove the last field:
       * ```ts
       * embed.spliceFields(-1, 1);
       * ```
       * @param index - The index to start at
       * @param deleteCount - The number of fields to remove
       * @param fields - The replacing field objects
       */
      spliceFields(index, deleteCount, ...fields) {
        validateFieldLength(fields.length - deleteCount, this.data.fields);
        embedFieldsArrayPredicate.parse(fields);
        if (this.data.fields) this.data.fields.splice(index, deleteCount, ...fields);
        else this.data.fields = fields;
        return this;
      }
      /**
       * Sets the fields for this embed.
       *
       * @remarks
       * This method is an alias for {@link EmbedBuilder.spliceFields}. More specifically,
       * it splices the entire array of fields, replacing them with the provided fields.
       *
       * You can set a maximum of 25 fields.
       * @param fields - The fields to set
       */
      setFields(...fields) {
        this.spliceFields(0, this.data.fields?.length ?? 0, ...normalizeArray(fields));
        return this;
      }
      /**
       * Sets the author of this embed.
       *
       * @param options - The options to use
       */
      setAuthor(options) {
        if (options === null) {
          this.data.author = void 0;
          return this;
        }
        embedAuthorPredicate.parse(options);
        this.data.author = { name: options.name, url: options.url, icon_url: options.iconURL };
        return this;
      }
      /**
       * Sets the color of this embed.
       *
       * @param color - The color to use
       */
      setColor(color) {
        colorPredicate.parse(color);
        if (Array.isArray(color)) {
          const [red, green, blue] = color;
          this.data.color = (red << 16) + (green << 8) + blue;
          return this;
        }
        this.data.color = color ?? void 0;
        return this;
      }
      /**
       * Sets the description of this embed.
       *
       * @param description - The description to use
       */
      setDescription(description) {
        descriptionPredicate.parse(description);
        this.data.description = description ?? void 0;
        return this;
      }
      /**
       * Sets the footer of this embed.
       *
       * @param options - The footer to use
       */
      setFooter(options) {
        if (options === null) {
          this.data.footer = void 0;
          return this;
        }
        embedFooterPredicate.parse(options);
        this.data.footer = { text: options.text, icon_url: options.iconURL };
        return this;
      }
      /**
       * Sets the image of this embed.
       *
       * @param url - The image URL to use
       */
      setImage(url) {
        imageURLPredicate.parse(url);
        this.data.image = url ? { url } : void 0;
        return this;
      }
      /**
       * Sets the thumbnail of this embed.
       *
       * @param url - The thumbnail URL to use
       */
      setThumbnail(url) {
        imageURLPredicate.parse(url);
        this.data.thumbnail = url ? { url } : void 0;
        return this;
      }
      /**
       * Sets the timestamp of this embed.
       *
       * @param timestamp - The timestamp or date to use
       */
      setTimestamp(timestamp2 = Date.now()) {
        timestampPredicate.parse(timestamp2);
        this.data.timestamp = timestamp2 ? new Date(timestamp2).toISOString() : void 0;
        return this;
      }
      /**
       * Sets the title for this embed.
       *
       * @param title - The title to use
       */
      setTitle(title) {
        titlePredicate.parse(title);
        this.data.title = title ?? void 0;
        return this;
      }
      /**
       * Sets the URL of this embed.
       *
       * @param url - The URL to use
       */
      setURL(url) {
        urlPredicate.parse(url);
        this.data.url = url ?? void 0;
        return this;
      }
      /**
       * Serializes this builder to API-compatible JSON data.
       *
       * @remarks
       * This method runs validations on the data before serializing it.
       * As such, it may throw an error if the data is invalid.
       */
      toJSON() {
        return { ...this.data };
      }
    };
    Assertions_exports2 = {};
    __export2(Assertions_exports2, {
      buttonLabelValidator: /* @__PURE__ */ __name(() => buttonLabelValidator, "buttonLabelValidator"),
      buttonStyleValidator: /* @__PURE__ */ __name(() => buttonStyleValidator, "buttonStyleValidator"),
      channelTypesValidator: /* @__PURE__ */ __name(() => channelTypesValidator, "channelTypesValidator"),
      customIdValidator: /* @__PURE__ */ __name(() => customIdValidator, "customIdValidator"),
      defaultValidator: /* @__PURE__ */ __name(() => defaultValidator, "defaultValidator"),
      disabledValidator: /* @__PURE__ */ __name(() => disabledValidator, "disabledValidator"),
      emojiValidator: /* @__PURE__ */ __name(() => emojiValidator, "emojiValidator"),
      idValidator: /* @__PURE__ */ __name(() => idValidator, "idValidator"),
      jsonOptionValidator: /* @__PURE__ */ __name(() => jsonOptionValidator, "jsonOptionValidator"),
      labelValueDescriptionValidator: /* @__PURE__ */ __name(() => labelValueDescriptionValidator, "labelValueDescriptionValidator"),
      minMaxValidator: /* @__PURE__ */ __name(() => minMaxValidator, "minMaxValidator"),
      optionValidator: /* @__PURE__ */ __name(() => optionValidator, "optionValidator"),
      optionsLengthValidator: /* @__PURE__ */ __name(() => optionsLengthValidator, "optionsLengthValidator"),
      optionsValidator: /* @__PURE__ */ __name(() => optionsValidator, "optionsValidator"),
      placeholderValidator: /* @__PURE__ */ __name(() => placeholderValidator, "placeholderValidator"),
      urlValidator: /* @__PURE__ */ __name(() => urlValidator, "urlValidator"),
      validateRequiredButtonParameters: /* @__PURE__ */ __name(() => validateRequiredButtonParameters, "validateRequiredButtonParameters"),
      validateRequiredSelectMenuOptionParameters: /* @__PURE__ */ __name(() => validateRequiredSelectMenuOptionParameters, "validateRequiredSelectMenuOptionParameters"),
      validateRequiredSelectMenuParameters: /* @__PURE__ */ __name(() => validateRequiredSelectMenuParameters, "validateRequiredSelectMenuParameters")
    });
    StringSelectMenuOptionBuilder = class {
      static {
        __name(this, "StringSelectMenuOptionBuilder");
      }
      /**
       * Creates a new string select menu option from API data.
       *
       * @param data - The API data to create this string select menu option with
       * @example
       * Creating a string select menu option from an API data object:
       * ```ts
       * const selectMenuOption = new SelectMenuOptionBuilder({
       * 	label: 'catchy label',
       * 	value: '1',
       * });
       * ```
       * @example
       * Creating a string select menu option using setters and API data:
       * ```ts
       * const selectMenuOption = new SelectMenuOptionBuilder({
       * 	default: true,
       * 	value: '1',
       * })
       * 	.setLabel('woah');
       * ```
       */
      constructor(data = {}) {
        this.data = data;
      }
      data;
      static {
        __name5(this, "StringSelectMenuOptionBuilder");
      }
      /**
       * Sets the label for this option.
       *
       * @param label - The label to use
       */
      setLabel(label) {
        this.data.label = labelValueDescriptionValidator.parse(label);
        return this;
      }
      /**
       * Sets the value for this option.
       *
       * @param value - The value to use
       */
      setValue(value) {
        this.data.value = labelValueDescriptionValidator.parse(value);
        return this;
      }
      /**
       * Sets the description for this option.
       *
       * @param description - The description to use
       */
      setDescription(description) {
        this.data.description = labelValueDescriptionValidator.parse(description);
        return this;
      }
      /**
       * Sets whether this option is selected by default.
       *
       * @param isDefault - Whether this option is selected by default
       */
      setDefault(isDefault = true) {
        this.data.default = defaultValidator.parse(isDefault);
        return this;
      }
      /**
       * Sets the emoji to display for this option.
       *
       * @param emoji - The emoji to use
       */
      setEmoji(emoji2) {
        this.data.emoji = emojiValidator.parse(emoji2);
        return this;
      }
      /**
       * {@inheritDoc BaseSelectMenuBuilder.toJSON}
       */
      toJSON() {
        validateRequiredSelectMenuOptionParameters(this.data.label, this.data.value);
        return {
          ...this.data
        };
      }
    };
    idValidator = s3.number().safeInt().greaterThanOrEqual(1).lessThan(4294967296).setValidationEnabled(isValidationEnabled);
    customIdValidator = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100).setValidationEnabled(isValidationEnabled);
    emojiValidator = s3.object({
      id: s3.string(),
      name: s3.string(),
      animated: s3.boolean()
    }).partial().strict().setValidationEnabled(isValidationEnabled);
    disabledValidator = s3.boolean();
    buttonLabelValidator = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(80).setValidationEnabled(isValidationEnabled);
    buttonStyleValidator = s3.nativeEnum(ButtonStyle);
    placeholderValidator = s3.string().lengthLessThanOrEqual(150).setValidationEnabled(isValidationEnabled);
    minMaxValidator = s3.number().int().greaterThanOrEqual(0).lessThanOrEqual(25).setValidationEnabled(isValidationEnabled);
    labelValueDescriptionValidator = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100).setValidationEnabled(isValidationEnabled);
    jsonOptionValidator = s3.object({
      label: labelValueDescriptionValidator,
      value: labelValueDescriptionValidator,
      description: labelValueDescriptionValidator.optional(),
      emoji: emojiValidator.optional(),
      default: s3.boolean().optional()
    }).setValidationEnabled(isValidationEnabled);
    optionValidator = s3.instance(StringSelectMenuOptionBuilder).setValidationEnabled(isValidationEnabled);
    optionsValidator = optionValidator.array().lengthGreaterThanOrEqual(0).setValidationEnabled(isValidationEnabled);
    optionsLengthValidator = s3.number().int().greaterThanOrEqual(0).lessThanOrEqual(25).setValidationEnabled(isValidationEnabled);
    __name(validateRequiredSelectMenuParameters, "validateRequiredSelectMenuParameters");
    __name5(validateRequiredSelectMenuParameters, "validateRequiredSelectMenuParameters");
    defaultValidator = s3.boolean();
    __name(validateRequiredSelectMenuOptionParameters, "validateRequiredSelectMenuOptionParameters");
    __name5(validateRequiredSelectMenuOptionParameters, "validateRequiredSelectMenuOptionParameters");
    channelTypesValidator = s3.nativeEnum(ChannelType).array().setValidationEnabled(isValidationEnabled);
    urlValidator = s3.string().url({
      allowedProtocols: ["http:", "https:", "discord:"]
    }).setValidationEnabled(isValidationEnabled);
    __name(validateRequiredButtonParameters, "validateRequiredButtonParameters");
    __name5(validateRequiredButtonParameters, "validateRequiredButtonParameters");
    ComponentBuilder = class {
      static {
        __name(this, "ComponentBuilder");
      }
      static {
        __name5(this, "ComponentBuilder");
      }
      /**
       * The API data associated with this component.
       */
      data;
      /**
       * Constructs a new kind of component.
       *
       * @param data - The data to construct a component out of
       */
      constructor(data) {
        this.data = data;
      }
      /**
       * Sets the id (not the custom id) for this component.
       *
       * @param id - The id for this component
       */
      setId(id) {
        this.data.id = idValidator.parse(id);
        return this;
      }
      /**
       * Clears the id of this component, defaulting to a default incremented id.
       */
      clearId() {
        this.data.id = void 0;
        return this;
      }
    };
    ButtonBuilder = class extends ComponentBuilder {
      static {
        __name(this, "ButtonBuilder");
      }
      static {
        __name5(this, "ButtonBuilder");
      }
      /**
       * Creates a new button from API data.
       *
       * @param data - The API data to create this button with
       * @example
       * Creating a button from an API data object:
       * ```ts
       * const button = new ButtonBuilder({
       * 	custom_id: 'a cool button',
       * 	style: ButtonStyle.Primary,
       * 	label: 'Click Me',
       * 	emoji: {
       * 		name: 'smile',
       * 		id: '123456789012345678',
       * 	},
       * });
       * ```
       * @example
       * Creating a button using setters and API data:
       * ```ts
       * const button = new ButtonBuilder({
       * 	style: ButtonStyle.Secondary,
       * 	label: 'Click Me',
       * })
       * 	.setEmoji({ name: '🙂' })
       * 	.setCustomId('another cool button');
       * ```
       */
      constructor(data) {
        super({ type: ComponentType.Button, ...data });
      }
      /**
       * Sets the style of this button.
       *
       * @param style - The style to use
       */
      setStyle(style) {
        this.data.style = buttonStyleValidator.parse(style);
        return this;
      }
      /**
       * Sets the URL for this button.
       *
       * @remarks
       * This method is only available to buttons using the `Link` button style.
       * Only three types of URL schemes are currently supported: `https://`, `http://`, and `discord://`.
       * @param url - The URL to use
       */
      setURL(url) {
        this.data.url = urlValidator.parse(url);
        return this;
      }
      /**
       * Sets the custom id for this button.
       *
       * @remarks
       * This method is only applicable to buttons that are not using the `Link` button style.
       * @param customId - The custom id to use
       */
      setCustomId(customId2) {
        this.data.custom_id = customIdValidator.parse(customId2);
        return this;
      }
      /**
       * Sets the SKU id that represents a purchasable SKU for this button.
       *
       * @remarks Only available when using premium-style buttons.
       * @param skuId - The SKU id to use
       */
      setSKUId(skuId) {
        this.data.sku_id = skuId;
        return this;
      }
      /**
       * Sets the emoji to display on this button.
       *
       * @param emoji - The emoji to use
       */
      setEmoji(emoji2) {
        this.data.emoji = emojiValidator.parse(emoji2);
        return this;
      }
      /**
       * Sets whether this button is disabled.
       *
       * @param disabled - Whether to disable this button
       */
      setDisabled(disabled = true) {
        this.data.disabled = disabledValidator.parse(disabled);
        return this;
      }
      /**
       * Sets the label for this button.
       *
       * @param label - The label to use
       */
      setLabel(label) {
        this.data.label = buttonLabelValidator.parse(label);
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        validateRequiredButtonParameters(
          this.data.style,
          this.data.label,
          this.data.emoji,
          this.data.custom_id,
          this.data.sku_id,
          this.data.url
        );
        return {
          ...this.data
        };
      }
    };
    Assertions_exports3 = {};
    __export2(Assertions_exports3, {
      checkboxGroupOptionPredicate: /* @__PURE__ */ __name(() => checkboxGroupOptionPredicate, "checkboxGroupOptionPredicate"),
      checkboxGroupPredicate: /* @__PURE__ */ __name(() => checkboxGroupPredicate, "checkboxGroupPredicate"),
      checkboxPredicate: /* @__PURE__ */ __name(() => checkboxPredicate, "checkboxPredicate"),
      radioGroupOptionPredicate: /* @__PURE__ */ __name(() => radioGroupOptionPredicate, "radioGroupOptionPredicate"),
      radioGroupPredicate: /* @__PURE__ */ __name(() => radioGroupPredicate, "radioGroupPredicate")
    });
    checkboxPredicate = s3.object({
      type: s3.literal(ComponentType.Checkbox),
      custom_id: customIdValidator,
      id: idValidator.optional(),
      default: s3.boolean().optional()
    }).setValidationEnabled(isValidationEnabled);
    checkboxGroupOptionPredicate = s3.object({
      label: s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100),
      value: s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100),
      description: s3.string().lengthLessThanOrEqual(100).optional(),
      default: s3.boolean().optional()
    }).setValidationEnabled(isValidationEnabled);
    checkboxGroupPredicate = s3.object({
      type: s3.literal(ComponentType.CheckboxGroup),
      custom_id: customIdValidator,
      id: idValidator.optional(),
      options: s3.array(checkboxGroupOptionPredicate).lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(10),
      min_values: s3.number().int().greaterThanOrEqual(0).lessThanOrEqual(10).optional(),
      max_values: s3.number().int().greaterThanOrEqual(1).lessThanOrEqual(10).optional(),
      required: s3.boolean().optional()
    }).reshape((data) => {
      if (data.min_values !== void 0 && data.max_values !== void 0 && data.min_values > data.max_values) {
        return Result.err(new RangeError("min_values cannot be greater than max_values"));
      }
      if (data.max_values !== void 0 && data.max_values > data.options.length) {
        return Result.err(new RangeError("max_values cannot be greater than the number of options"));
      }
      if (data.min_values !== void 0 && data.min_values > data.options.length) {
        return Result.err(new RangeError("min_values cannot be greater than the number of options"));
      }
      if (data.required === true && data.min_values === 0) {
        return Result.err(new RangeError("If required is true, min_values must be at least 1"));
      }
      const defaultCount = data.options.filter((option) => option.default === true).length;
      if (data.max_values !== void 0 && defaultCount > data.max_values) {
        return Result.err(new RangeError("The number of default options cannot be greater than max_values"));
      }
      const values = data.options.map((option) => option.value);
      const uniqueValues = new Set(values);
      if (uniqueValues.size !== values.length) {
        return Result.err(new RangeError("Each option in a checkbox group must have a unique value"));
      }
      return Result.ok(data);
    }).setValidationEnabled(isValidationEnabled);
    radioGroupOptionPredicate = checkboxGroupOptionPredicate;
    radioGroupPredicate = s3.object({
      type: s3.literal(ComponentType.RadioGroup),
      custom_id: customIdValidator,
      id: idValidator.optional(),
      options: s3.array(radioGroupOptionPredicate).lengthGreaterThanOrEqual(2).lengthLessThanOrEqual(10),
      required: s3.boolean().optional()
    }).reshape((data) => {
      const defaultCount = data.options.filter((option) => option.default === true).length;
      if (defaultCount > 1) {
        return Result.err(new RangeError("There can be at most one default option in a radio group"));
      }
      const values = data.options.map((option) => option.value);
      const uniqueValues = new Set(values);
      if (uniqueValues.size !== values.length) {
        return Result.err(new RangeError("Each option in a radio group must have a unique value"));
      }
      return Result.ok(data);
    }).setValidationEnabled(isValidationEnabled);
    CheckboxBuilder = class extends ComponentBuilder {
      static {
        __name(this, "CheckboxBuilder");
      }
      static {
        __name5(this, "CheckboxBuilder");
      }
      /**
       * Creates a new checkbox from API data.
       *
       * @param data - The API data to create this checkbox with
       * @example
       * Creating a checkbox from an API data object:
       * ```ts
       * const checkbox = new CheckboxBuilder({
       * 	custom_id: 'accept_terms',
       * 	default: false,
       * });
       * ```
       * @example
       * Creating a checkbox using setters and API data:
       * ```ts
       * const checkbox = new CheckboxBuilder()
       * 	.setCustomId('subscribe_newsletter')
       * 	.setDefault(true);
       * ```
       */
      constructor(data) {
        super({ type: ComponentType.Checkbox, ...data });
      }
      /**
       * Sets the custom id of this checkbox.
       *
       * @param customId - The custom id to use
       */
      setCustomId(customId2) {
        this.data.custom_id = customId2;
        return this;
      }
      /**
       * Sets whether this checkbox is checked by default.
       *
       * @param isDefault - Whether the checkbox should be checked by default
       */
      setDefault(isDefault) {
        this.data.default = isDefault;
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        checkboxPredicate.parse(this.data);
        return {
          ...this.data
        };
      }
    };
    CheckboxGroupOptionBuilder = class {
      static {
        __name(this, "CheckboxGroupOptionBuilder");
      }
      /**
       * Creates a new checkbox group option from API data.
       *
       * @param data - The API data to create this checkbox group option with
       * @example
       * Creating a checkbox group option from an API data object:
       * ```ts
       * const option = new CheckboxGroupOptionBuilder({
       * 	label: 'Option 1',
       * 	value: 'option_1',
       * });
       * ```
       * @example
       * Creating a checkbox group option using setters and API data:
       * ```ts
       * const option = new CheckboxGroupOptionBuilder()
       * 	.setLabel('Option 2')
       * 	.setValue('option_2');
       * ```
       */
      constructor(data = {}) {
        this.data = data;
      }
      data;
      static {
        __name5(this, "CheckboxGroupOptionBuilder");
      }
      /**
       * Sets the label for this option.
       *
       * @param label - The label to use
       */
      setLabel(label) {
        this.data.label = label;
        return this;
      }
      /**
       * Sets the value for this option.
       *
       * @param value - The value to use
       */
      setValue(value) {
        this.data.value = value;
        return this;
      }
      /**
       * Sets the description for this option.
       *
       * @param description - The description to use
       */
      setDescription(description) {
        this.data.description = description;
        return this;
      }
      /**
       * Sets whether this option is selected by default.
       *
       * @param isDefault - Whether the option should be selected by default
       */
      setDefault(isDefault) {
        this.data.default = isDefault;
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        checkboxGroupOptionPredicate.parse(this.data);
        return {
          ...this.data
        };
      }
    };
    CheckboxGroupBuilder = class extends ComponentBuilder {
      static {
        __name(this, "CheckboxGroupBuilder");
      }
      static {
        __name5(this, "CheckboxGroupBuilder");
      }
      /**
       * The options within this checkbox group.
       */
      options;
      /**
       * Creates a new checkbox group from API data.
       *
       * @param data - The API data to create this checkbox group with
       * @example
       * Creating a checkbox group from an API data object:
       * ```ts
       * const checkboxGroup = new CheckboxGroupBuilder({
       * 	custom_id: 'select_options',
       * 	options: [
       * 		{ label: 'Option 1', value: 'option_1' },
       * 		{ label: 'Option 2', value: 'option_2' },
       * 	],
       * });
       * ```
       * @example
       * Creating a checkbox group using setters and API data:
       * ```ts
       * const checkboxGroup = new CheckboxGroupBuilder()
       * 	.setCustomId('choose_items')
       * 	.setOptions([
       * 		{ label: 'Item A', value: 'item_a' },
       * 		{ label: 'Item B', value: 'item_b' },
       * 	])
       * 	.setMinValues(1)
       * 	.setMaxValues(2);
       * ```
       */
      constructor(data) {
        const { options, ...initData } = data ?? {};
        super({ ...initData, type: ComponentType.CheckboxGroup });
        this.options = options?.map((option) => new CheckboxGroupOptionBuilder(option)) ?? [];
      }
      /**
       * Sets the custom id of this checkbox group.
       *
       * @param customId - The custom id to use
       */
      setCustomId(customId2) {
        this.data.custom_id = customId2;
        return this;
      }
      /**
       * Adds options to this checkbox group.
       *
       * @param options - The options to add
       */
      addOptions(...options) {
        const normalizedOptions = normalizeArray(options);
        this.options.push(
          ...normalizedOptions.map((normalizedOption) => {
            const json = "toJSON" in normalizedOption ? normalizedOption.toJSON() : normalizedOption;
            const option = new CheckboxGroupOptionBuilder(json);
            checkboxGroupOptionPredicate.parse(option.toJSON());
            return option;
          })
        );
        return this;
      }
      /**
       * Sets the options for this checkbox group.
       *
       * @param options - The options to use
       */
      setOptions(...options) {
        return this.spliceOptions(0, this.options.length, ...options);
      }
      /**
       * Removes, replaces, or inserts options for this checkbox group.
       *
       * @remarks
       * This method behaves similarly
       * to {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/splice | Array.prototype.splice()}.
       * It's useful for modifying and adjusting the order of existing options.
       * @param index - The index to start at
       * @param deleteCount - The number of options to remove
       * @param options - The replacing option objects or builders
       */
      spliceOptions(index, deleteCount, ...options) {
        const normalizedOptions = normalizeArray(options);
        const clone = [...this.options];
        clone.splice(
          index,
          deleteCount,
          ...normalizedOptions.map((normalizedOption) => {
            const json = "toJSON" in normalizedOption ? normalizedOption.toJSON() : normalizedOption;
            const option = new CheckboxGroupOptionBuilder(json);
            checkboxGroupOptionPredicate.parse(option.toJSON());
            return option;
          })
        );
        this.options.splice(0, this.options.length, ...clone);
        return this;
      }
      /**
       * Sets the minimum number of options that must be selected.
       *
       * @param minValues - The minimum number of options that must be selected
       */
      setMinValues(minValues) {
        this.data.min_values = minValues;
        return this;
      }
      /**
       * Sets the maximum number of options that can be selected.
       *
       * @param maxValues - The maximum number of options that can be selected
       */
      setMaxValues(maxValues) {
        this.data.max_values = maxValues;
        return this;
      }
      /**
       * Sets whether selecting options is required.
       *
       * @param required - Whether selecting options is required
       */
      setRequired(required) {
        this.data.required = required;
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        const data = {
          ...this.data,
          options: this.options.map((option) => option.toJSON())
        };
        checkboxGroupPredicate.parse(data);
        return data;
      }
    };
    RadioGroupOptionBuilder = class {
      static {
        __name(this, "RadioGroupOptionBuilder");
      }
      /**
       * Creates a new radio group option from API data.
       *
       * @param data - The API data to create this radio group option with
       * @example
       * Creating a radio group option from an API data object:
       * ```ts
       * const option = new RadioGroupOptionBuilder({
       * 	label: 'Option 1',
       * 	value: 'option_1',
       * });
       * ```
       * @example
       * Creating a radio group option using setters and API data:
       * ```ts
       * const option = new RadioGroupOptionBuilder()
       * 	.setLabel('Option 2')
       * 	.setValue('option_2');
       * ```
       */
      constructor(data = {}) {
        this.data = data;
      }
      data;
      static {
        __name5(this, "RadioGroupOptionBuilder");
      }
      /**
       * Sets the label for this option.
       *
       * @param label - The label to use
       */
      setLabel(label) {
        this.data.label = label;
        return this;
      }
      /**
       * Sets the value for this option.
       *
       * @param value - The value to use
       */
      setValue(value) {
        this.data.value = value;
        return this;
      }
      /**
       * Sets the description for this option.
       *
       * @param description - The description to use
       */
      setDescription(description) {
        this.data.description = description;
        return this;
      }
      /**
       * Sets whether this option is selected by default.
       *
       * @param isDefault - Whether the option should be selected by default
       */
      setDefault(isDefault) {
        this.data.default = isDefault;
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        radioGroupOptionPredicate.parse(this.data);
        return {
          ...this.data
        };
      }
    };
    RadioGroupBuilder = class extends ComponentBuilder {
      static {
        __name(this, "RadioGroupBuilder");
      }
      static {
        __name5(this, "RadioGroupBuilder");
      }
      /**
       * The options within this radio group.
       */
      options;
      /**
       * Creates a new radio group from API data.
       *
       * @param data - The API data to create this radio group with
       * @example
       * Creating a radio group from an API data object:
       * ```ts
       * const radioGroup = new RadioGroupBuilder({
       * 	custom_id: 'select_options',
       * 	options: [
       * 		{ label: 'Option 1', value: 'option_1' },
       * 		{ label: 'Option 2', value: 'option_2' },
       * 	],
       * });
       * ```
       * @example
       * Creating a radio group using setters and API data:
       * ```ts
       * const radioGroup = new RadioGroupBuilder()
       * 	.setCustomId('choose_items')
       * 	.setOptions([
       * 		{ label: 'Item A', value: 'item_a' },
       * 		{ label: 'Item B', value: 'item_b' },
       * 	])
       * ```
       */
      constructor(data) {
        const { options, ...initData } = data ?? {};
        super({ ...initData, type: ComponentType.RadioGroup });
        this.options = options?.map((option) => new RadioGroupOptionBuilder(option)) ?? [];
      }
      /**
       * Sets the custom id of this radio group.
       *
       * @param customId - The custom id to use
       */
      setCustomId(customId2) {
        this.data.custom_id = customId2;
        return this;
      }
      /**
       * Adds options to this radio group.
       *
       * @param options - The options to add
       */
      addOptions(...options) {
        const normalizedOptions = normalizeArray(options);
        this.options.push(
          ...normalizedOptions.map((normalizedOption) => {
            const json = "toJSON" in normalizedOption ? normalizedOption.toJSON() : normalizedOption;
            const option = new RadioGroupOptionBuilder(json);
            radioGroupOptionPredicate.parse(option.toJSON());
            return option;
          })
        );
        return this;
      }
      /**
       * Sets the options for this radio group.
       *
       * @param options - The options to use
       */
      setOptions(...options) {
        return this.spliceOptions(0, this.options.length, ...options);
      }
      /**
       * Removes, replaces, or inserts options for this radio group.
       *
       * @remarks
       * This method behaves similarly
       * to {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/splice | Array.prototype.splice()}.
       * It's useful for modifying and adjusting the order of existing options.
       * @param index - The index to start at
       * @param deleteCount - The number of options to remove
       * @param options - The replacing option objects or builders
       */
      spliceOptions(index, deleteCount, ...options) {
        const normalizedOptions = normalizeArray(options);
        const clone = [...this.options];
        clone.splice(
          index,
          deleteCount,
          ...normalizedOptions.map((normalizedOption) => {
            const json = "toJSON" in normalizedOption ? normalizedOption.toJSON() : normalizedOption;
            const option = new RadioGroupOptionBuilder(json);
            radioGroupOptionPredicate.parse(option.toJSON());
            return option;
          })
        );
        this.options.splice(0, this.options.length, ...clone);
        return this;
      }
      /**
       * Sets whether selecting options is required.
       *
       * @param required - Whether selecting options is required
       */
      setRequired(required) {
        this.data.required = required;
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        const data = {
          ...this.data,
          options: this.options.map((option) => option.toJSON())
        };
        radioGroupPredicate.parse(data);
        return data;
      }
    };
    Assertions_exports4 = {};
    __export2(Assertions_exports4, {
      fileUploadPredicate: /* @__PURE__ */ __name(() => fileUploadPredicate, "fileUploadPredicate")
    });
    fileUploadTypesValidator = s3.array(
      s3.union([
        s3.literal("audio"),
        s3.literal("image"),
        s3.literal("video"),
        s3.string().lengthGreaterThanOrEqual(2).regex(/^\./)
      ])
    ).lengthLessThanOrEqual(10).setValidationEnabled(isValidationEnabled);
    fileUploadPredicate = s3.object({
      type: s3.literal(ComponentType.FileUpload),
      id: idValidator.optional(),
      custom_id: customIdValidator,
      min_values: s3.number().greaterThanOrEqual(0).lessThanOrEqual(10).optional(),
      max_values: s3.number().greaterThanOrEqual(1).lessThanOrEqual(10).optional(),
      file_types: fileUploadTypesValidator.optional(),
      required: s3.boolean().optional()
    });
    FileUploadBuilder = class extends ComponentBuilder {
      static {
        __name(this, "FileUploadBuilder");
      }
      static {
        __name5(this, "FileUploadBuilder");
      }
      /**
       * Creates a new file upload.
       *
       * @param data - The API data to create this file upload with
       * @example
       * Creating a file upload from an API data object:
       * ```ts
       * const fileUpload = new FileUploadBuilder({
       * 	custom_id: "file_upload",
       *  min_values: 2,
       *  max_values: 5,
       *  file_types: ["image", ".pdf"],
       * });
       * ```
       * @example
       * Creating a file upload using setters and API data:
       * ```ts
       * const fileUpload = new FileUploadBuilder({
       * 	custom_id: "file_upload",
       *  min_values: 2,
       *  max_values: 5,
       * })
       * 	.setFileTypes("image", ".pdf")
       * 	.setRequired();
       * ```
       */
      constructor(data = {}) {
        super({ type: ComponentType.FileUpload, ...data });
      }
      /**
       * Sets the custom id for this file upload.
       *
       * @param customId - The custom id to use
       */
      setCustomId(customId2) {
        this.data.custom_id = customId2;
        return this;
      }
      /**
       * Sets the minimum number of file uploads required.
       *
       * @param minValues - The minimum values that must be uploaded
       */
      setMinValues(minValues) {
        this.data.min_values = minValues;
        return this;
      }
      /**
       * Clears the minimum values.
       */
      clearMinValues() {
        this.data.min_values = void 0;
        return this;
      }
      /**
       * Sets the maximum number of file uploads required.
       *
       * @param maxValues - The maximum values that can be uploaded
       */
      setMaxValues(maxValues) {
        this.data.max_values = maxValues;
        return this;
      }
      /**
       * Clears the maximum values.
       */
      clearMaxValues() {
        this.data.max_values = void 0;
        return this;
      }
      /**
       * Adds file types allowed in this file upload.
       *
       * @remarks
       * When specifying only extensions, include `.jpg` for image uploads and both `.mp4` and `.mov`
       * for video uploads due to mobile platform limitations.
       * @param fileTypes - The file groups or dot-prefixed extensions to allow
       */
      addFileTypes(...fileTypes) {
        this.data.file_types ??= [];
        this.data.file_types.push(...normalizeArray(fileTypes));
        return this;
      }
      /**
       * Sets the file types allowed in this file upload.
       *
       * @remarks
       * When specifying only extensions, include `.jpg` for image uploads and both `.mp4` and `.mov`
       * for video uploads due to mobile platform limitations.
       * @param fileTypes - The file groups or dot-prefixed extensions to allow
       */
      setFileTypes(...fileTypes) {
        this.data.file_types = normalizeArray(fileTypes);
        return this;
      }
      /**
       * Clears the file types allowed in this file upload.
       */
      clearFileTypes() {
        this.data.file_types = void 0;
        return this;
      }
      /**
       * Sets whether this file upload is required.
       *
       * @param required - Whether this file upload is required
       */
      setRequired(required = true) {
        this.data.required = required;
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        fileUploadPredicate.parse(this.data);
        return this.data;
      }
    };
    Assertions_exports5 = {};
    __export2(Assertions_exports5, {
      labelValidator: /* @__PURE__ */ __name(() => labelValidator, "labelValidator"),
      maxLengthValidator: /* @__PURE__ */ __name(() => maxLengthValidator, "maxLengthValidator"),
      minLengthValidator: /* @__PURE__ */ __name(() => minLengthValidator, "minLengthValidator"),
      placeholderValidator: /* @__PURE__ */ __name(() => placeholderValidator2, "placeholderValidator"),
      requiredValidator: /* @__PURE__ */ __name(() => requiredValidator, "requiredValidator"),
      textInputPredicate: /* @__PURE__ */ __name(() => textInputPredicate, "textInputPredicate"),
      textInputStyleValidator: /* @__PURE__ */ __name(() => textInputStyleValidator, "textInputStyleValidator"),
      validateRequiredParameters: /* @__PURE__ */ __name(() => validateRequiredParameters, "validateRequiredParameters"),
      valueValidator: /* @__PURE__ */ __name(() => valueValidator, "valueValidator")
    });
    textInputStyleValidator = s3.nativeEnum(TextInputStyle).setValidationEnabled(isValidationEnabled);
    minLengthValidator = s3.number().int().greaterThanOrEqual(0).lessThanOrEqual(4e3).setValidationEnabled(isValidationEnabled);
    maxLengthValidator = s3.number().int().greaterThanOrEqual(1).lessThanOrEqual(4e3).setValidationEnabled(isValidationEnabled);
    requiredValidator = s3.boolean().setValidationEnabled(isValidationEnabled);
    valueValidator = s3.string().lengthLessThanOrEqual(4e3).setValidationEnabled(isValidationEnabled);
    placeholderValidator2 = s3.string().lengthLessThanOrEqual(100).setValidationEnabled(isValidationEnabled);
    labelValidator = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(45).setValidationEnabled(isValidationEnabled);
    textInputPredicate = s3.object({
      type: s3.literal(ComponentType.TextInput),
      custom_id: customIdValidator,
      style: textInputStyleValidator,
      id: idValidator.optional(),
      min_length: minLengthValidator.optional(),
      max_length: maxLengthValidator.optional(),
      placeholder: placeholderValidator2.optional(),
      value: valueValidator.optional(),
      required: requiredValidator.optional()
    }).setValidationEnabled(isValidationEnabled);
    __name(validateRequiredParameters, "validateRequiredParameters");
    __name5(validateRequiredParameters, "validateRequiredParameters");
    BaseSelectMenuBuilder = class extends ComponentBuilder {
      static {
        __name(this, "BaseSelectMenuBuilder");
      }
      static {
        __name5(this, "BaseSelectMenuBuilder");
      }
      /**
       * Sets the placeholder for this select menu.
       *
       * @param placeholder - The placeholder to use
       */
      setPlaceholder(placeholder) {
        this.data.placeholder = placeholderValidator.parse(placeholder);
        return this;
      }
      /**
       * Sets the minimum values that must be selected in the select menu.
       *
       * @param minValues - The minimum values that must be selected
       */
      setMinValues(minValues) {
        this.data.min_values = minMaxValidator.parse(minValues);
        return this;
      }
      /**
       * Sets the maximum values that can be selected in the select menu.
       *
       * @param maxValues - The maximum values that can be selected
       */
      setMaxValues(maxValues) {
        this.data.max_values = minMaxValidator.parse(maxValues);
        return this;
      }
      /**
       * Sets the custom id for this select menu.
       *
       * @param customId - The custom id to use
       */
      setCustomId(customId2) {
        this.data.custom_id = customIdValidator.parse(customId2);
        return this;
      }
      /**
       * Sets whether this select menu is disabled.
       *
       * @param disabled - Whether this select menu is disabled
       */
      setDisabled(disabled = true) {
        this.data.disabled = disabledValidator.parse(disabled);
        return this;
      }
      /**
       * Sets whether this select menu is required.
       *
       * @remarks Only for use in modals.
       * @param required - Whether this select menu is required
       */
      setRequired(required = true) {
        this.data.required = requiredValidator.parse(required);
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        customIdValidator.parse(this.data.custom_id);
        return {
          ...this.data
        };
      }
    };
    ChannelSelectMenuBuilder = class extends BaseSelectMenuBuilder {
      static {
        __name(this, "ChannelSelectMenuBuilder");
      }
      static {
        __name5(this, "ChannelSelectMenuBuilder");
      }
      /**
       * Creates a new select menu from API data.
       *
       * @param data - The API data to create this select menu with
       * @example
       * Creating a select menu from an API data object:
       * ```ts
       * const selectMenu = new ChannelSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * 	placeholder: 'select an option',
       * 	max_values: 2,
       * });
       * ```
       * @example
       * Creating a select menu using setters and API data:
       * ```ts
       * const selectMenu = new ChannelSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * })
       * 	.addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement)
       * 	.setMinValues(2);
       * ```
       */
      constructor(data) {
        super({ ...data, type: ComponentType.ChannelSelect });
      }
      /**
       * Adds channel types to this select menu.
       *
       * @param types - The channel types to use
       */
      addChannelTypes(...types) {
        const normalizedTypes = normalizeArray(types);
        this.data.channel_types ??= [];
        this.data.channel_types.push(...channelTypesValidator.parse(normalizedTypes));
        return this;
      }
      /**
       * Sets channel types for this select menu.
       *
       * @param types - The channel types to use
       */
      setChannelTypes(...types) {
        const normalizedTypes = normalizeArray(types);
        this.data.channel_types ??= [];
        this.data.channel_types.splice(0, this.data.channel_types.length, ...channelTypesValidator.parse(normalizedTypes));
        return this;
      }
      /**
       * Adds default channels to this auto populated select menu.
       *
       * @param channels - The channels to add
       */
      addDefaultChannels(...channels) {
        const normalizedValues = normalizeArray(channels);
        optionsLengthValidator.parse((this.data.default_values?.length ?? 0) + normalizedValues.length);
        this.data.default_values ??= [];
        this.data.default_values.push(
          ...normalizedValues.map((id) => ({
            id,
            type: SelectMenuDefaultValueType.Channel
          }))
        );
        return this;
      }
      /**
       * Sets default channels for this auto populated select menu.
       *
       * @param channels - The channels to set
       */
      setDefaultChannels(...channels) {
        const normalizedValues = normalizeArray(channels);
        optionsLengthValidator.parse(normalizedValues.length);
        this.data.default_values = normalizedValues.map((id) => ({
          id,
          type: SelectMenuDefaultValueType.Channel
        }));
        return this;
      }
      /**
       * {@inheritDoc BaseSelectMenuBuilder.toJSON}
       */
      toJSON() {
        customIdValidator.parse(this.data.custom_id);
        return {
          ...this.data
        };
      }
    };
    MentionableSelectMenuBuilder = class extends BaseSelectMenuBuilder {
      static {
        __name(this, "MentionableSelectMenuBuilder");
      }
      static {
        __name5(this, "MentionableSelectMenuBuilder");
      }
      /**
       * Creates a new select menu from API data.
       *
       * @param data - The API data to create this select menu with
       * @example
       * Creating a select menu from an API data object:
       * ```ts
       * const selectMenu = new MentionableSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * 	placeholder: 'select an option',
       * 	max_values: 2,
       * });
       * ```
       * @example
       * Creating a select menu using setters and API data:
       * ```ts
       * const selectMenu = new MentionableSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * })
       * 	.setMinValues(1);
       * ```
       */
      constructor(data) {
        super({ ...data, type: ComponentType.MentionableSelect });
      }
      /**
       * Adds default roles to this auto populated select menu.
       *
       * @param roles - The roles to add
       */
      addDefaultRoles(...roles) {
        const normalizedValues = normalizeArray(roles);
        optionsLengthValidator.parse((this.data.default_values?.length ?? 0) + normalizedValues.length);
        this.data.default_values ??= [];
        this.data.default_values.push(
          ...normalizedValues.map((id) => ({
            id,
            type: SelectMenuDefaultValueType.Role
          }))
        );
        return this;
      }
      /**
       * Adds default users to this auto populated select menu.
       *
       * @param users - The users to add
       */
      addDefaultUsers(...users) {
        const normalizedValues = normalizeArray(users);
        optionsLengthValidator.parse((this.data.default_values?.length ?? 0) + normalizedValues.length);
        this.data.default_values ??= [];
        this.data.default_values.push(
          ...normalizedValues.map((id) => ({
            id,
            type: SelectMenuDefaultValueType.User
          }))
        );
        return this;
      }
      /**
       * Adds default values to this auto populated select menu.
       *
       * @param values - The values to add
       */
      addDefaultValues(...values) {
        const normalizedValues = normalizeArray(values);
        optionsLengthValidator.parse((this.data.default_values?.length ?? 0) + normalizedValues.length);
        this.data.default_values ??= [];
        this.data.default_values.push(...normalizedValues);
        return this;
      }
      /**
       * Sets default values for this auto populated select menu.
       *
       * @param values - The values to set
       */
      setDefaultValues(...values) {
        const normalizedValues = normalizeArray(values);
        optionsLengthValidator.parse(normalizedValues.length);
        this.data.default_values = normalizedValues;
        return this;
      }
    };
    RoleSelectMenuBuilder = class extends BaseSelectMenuBuilder {
      static {
        __name(this, "RoleSelectMenuBuilder");
      }
      static {
        __name5(this, "RoleSelectMenuBuilder");
      }
      /**
       * Creates a new select menu from API data.
       *
       * @param data - The API data to create this select menu with
       * @example
       * Creating a select menu from an API data object:
       * ```ts
       * const selectMenu = new RoleSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * 	placeholder: 'select an option',
       * 	max_values: 2,
       * });
       * ```
       * @example
       * Creating a select menu using setters and API data:
       * ```ts
       * const selectMenu = new RoleSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * })
       * 	.setMinValues(1);
       * ```
       */
      constructor(data) {
        super({ ...data, type: ComponentType.RoleSelect });
      }
      /**
       * Adds default roles to this auto populated select menu.
       *
       * @param roles - The roles to add
       */
      addDefaultRoles(...roles) {
        const normalizedValues = normalizeArray(roles);
        optionsLengthValidator.parse((this.data.default_values?.length ?? 0) + normalizedValues.length);
        this.data.default_values ??= [];
        this.data.default_values.push(
          ...normalizedValues.map((id) => ({
            id,
            type: SelectMenuDefaultValueType.Role
          }))
        );
        return this;
      }
      /**
       * Sets default roles for this auto populated select menu.
       *
       * @param roles - The roles to set
       */
      setDefaultRoles(...roles) {
        const normalizedValues = normalizeArray(roles);
        optionsLengthValidator.parse(normalizedValues.length);
        this.data.default_values = normalizedValues.map((id) => ({
          id,
          type: SelectMenuDefaultValueType.Role
        }));
        return this;
      }
    };
    Assertions_exports6 = {};
    __export2(Assertions_exports6, {
      selectMenuChannelPredicate: /* @__PURE__ */ __name(() => selectMenuChannelPredicate, "selectMenuChannelPredicate"),
      selectMenuMentionablePredicate: /* @__PURE__ */ __name(() => selectMenuMentionablePredicate, "selectMenuMentionablePredicate"),
      selectMenuRolePredicate: /* @__PURE__ */ __name(() => selectMenuRolePredicate, "selectMenuRolePredicate"),
      selectMenuStringOptionPredicate: /* @__PURE__ */ __name(() => selectMenuStringOptionPredicate, "selectMenuStringOptionPredicate"),
      selectMenuStringPredicate: /* @__PURE__ */ __name(() => selectMenuStringPredicate, "selectMenuStringPredicate"),
      selectMenuUserPredicate: /* @__PURE__ */ __name(() => selectMenuUserPredicate, "selectMenuUserPredicate")
    });
    selectMenuBasePredicate = s3.object({
      id: idValidator.optional(),
      placeholder: s3.string().lengthLessThanOrEqual(150).optional(),
      min_values: s3.number().greaterThanOrEqual(0).lessThanOrEqual(25).optional(),
      max_values: s3.number().greaterThanOrEqual(0).lessThanOrEqual(25).optional(),
      custom_id: customIdValidator,
      disabled: s3.boolean().optional()
    });
    selectMenuChannelPredicate = selectMenuBasePredicate.extend({
      type: s3.literal(ComponentType.ChannelSelect),
      channel_types: s3.nativeEnum(ChannelType).array().optional(),
      default_values: s3.object({ id: s3.string(), type: s3.literal(SelectMenuDefaultValueType.Channel) }).array().lengthLessThanOrEqual(25).optional()
    }).setValidationEnabled(isValidationEnabled);
    selectMenuMentionablePredicate = selectMenuBasePredicate.extend({
      type: s3.literal(ComponentType.MentionableSelect),
      default_values: s3.object({
        id: s3.string(),
        type: s3.union([s3.literal(SelectMenuDefaultValueType.Role), s3.literal(SelectMenuDefaultValueType.User)])
      }).array().lengthLessThanOrEqual(25).optional()
    }).setValidationEnabled(isValidationEnabled);
    selectMenuRolePredicate = selectMenuBasePredicate.extend({
      type: s3.literal(ComponentType.RoleSelect),
      default_values: s3.object({ id: s3.string(), type: s3.literal(SelectMenuDefaultValueType.Role) }).array().lengthLessThanOrEqual(25).optional()
    }).setValidationEnabled(isValidationEnabled);
    selectMenuUserPredicate = selectMenuBasePredicate.extend({
      type: s3.literal(ComponentType.UserSelect),
      default_values: s3.object({ id: s3.string(), type: s3.literal(SelectMenuDefaultValueType.User) }).array().lengthLessThanOrEqual(25).optional()
    }).setValidationEnabled(isValidationEnabled);
    selectMenuStringOptionPredicate = s3.object({
      label: s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100),
      value: s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100),
      description: s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100).optional(),
      emoji: emojiValidator.optional(),
      default: s3.boolean().optional()
    }).setValidationEnabled(isValidationEnabled);
    selectMenuStringPredicate = selectMenuBasePredicate.extend({
      type: s3.literal(ComponentType.StringSelect),
      options: selectMenuStringOptionPredicate.array().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(25)
    }).reshape((value) => {
      if (value.min_values !== void 0 && value.options.length < value.min_values) {
        return Result.err(new RangeError(`The number of options must be greater than or equal to min_values`));
      }
      if (value.min_values !== void 0 && value.max_values !== void 0 && value.min_values > value.max_values) {
        return Result.err(
          new RangeError(`The maximum amount of options must be greater than or equal to the minimum amount of options`)
        );
      }
      return Result.ok(value);
    }).setValidationEnabled(isValidationEnabled);
    StringSelectMenuBuilder = class extends BaseSelectMenuBuilder {
      static {
        __name(this, "StringSelectMenuBuilder");
      }
      static {
        __name5(this, "StringSelectMenuBuilder");
      }
      /**
       * The options within this select menu.
       */
      options;
      /**
       * Creates a new select menu from API data.
       *
       * @param data - The API data to create this select menu with
       * @example
       * Creating a select menu from an API data object:
       * ```ts
       * const selectMenu = new StringSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * 	placeholder: 'select an option',
       * 	max_values: 2,
       * 	options: [
       * 		{ label: 'option 1', value: '1' },
       * 		{ label: 'option 2', value: '2' },
       * 		{ label: 'option 3', value: '3' },
       * 	],
       * });
       * ```
       * @example
       * Creating a select menu using setters and API data:
       * ```ts
       * const selectMenu = new StringSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * })
       * 	.setMinValues(1)
       * 	.addOptions({
       * 		label: 'Catchy',
       * 		value: 'catch',
       * 	});
       * ```
       */
      constructor(data) {
        const { options, ...initData } = data ?? {};
        super({ ...initData, type: ComponentType.StringSelect });
        this.options = options?.map((option) => new StringSelectMenuOptionBuilder(option)) ?? [];
      }
      /**
       * Adds options to this select menu.
       *
       * @param options - The options to add
       */
      addOptions(...options) {
        const normalizedOptions = normalizeArray(options);
        optionsLengthValidator.parse(this.options.length + normalizedOptions.length);
        this.options.push(
          ...normalizedOptions.map(
            (normalizedOption) => normalizedOption instanceof StringSelectMenuOptionBuilder ? normalizedOption : new StringSelectMenuOptionBuilder(selectMenuStringOptionPredicate.parse(normalizedOption))
          )
        );
        return this;
      }
      /**
       * Sets the options for this select menu.
       *
       * @param options - The options to set
       */
      setOptions(...options) {
        return this.spliceOptions(0, this.options.length, ...options);
      }
      /**
       * Removes, replaces, or inserts options for this select menu.
       *
       * @remarks
       * This method behaves similarly
       * to {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/splice | Array.prototype.splice()}.
       * It's useful for modifying and adjusting the order of existing options.
       * @example
       * Remove the first option:
       * ```ts
       * selectMenu.spliceOptions(0, 1);
       * ```
       * @example
       * Remove the first n option:
       * ```ts
       * const n = 4;
       * selectMenu.spliceOptions(0, n);
       * ```
       * @example
       * Remove the last option:
       * ```ts
       * selectMenu.spliceOptions(-1, 1);
       * ```
       * @param index - The index to start at
       * @param deleteCount - The number of options to remove
       * @param options - The replacing option objects or builders
       */
      spliceOptions(index, deleteCount, ...options) {
        const normalizedOptions = normalizeArray(options);
        const clone = [...this.options];
        clone.splice(
          index,
          deleteCount,
          ...normalizedOptions.map(
            (normalizedOption) => normalizedOption instanceof StringSelectMenuOptionBuilder ? normalizedOption : new StringSelectMenuOptionBuilder(selectMenuStringOptionPredicate.parse(normalizedOption))
          )
        );
        optionsLengthValidator.parse(clone.length);
        this.options.splice(0, this.options.length, ...clone);
        return this;
      }
      /**
       * {@inheritDoc BaseSelectMenuBuilder.toJSON}
       */
      toJSON() {
        validateRequiredSelectMenuParameters(this.options, this.data.custom_id);
        return {
          ...this.data,
          options: this.options.map((option) => option.toJSON())
        };
      }
    };
    UserSelectMenuBuilder = class extends BaseSelectMenuBuilder {
      static {
        __name(this, "UserSelectMenuBuilder");
      }
      static {
        __name5(this, "UserSelectMenuBuilder");
      }
      /**
       * Creates a new select menu from API data.
       *
       * @param data - The API data to create this select menu with
       * @example
       * Creating a select menu from an API data object:
       * ```ts
       * const selectMenu = new UserSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * 	placeholder: 'select an option',
       * 	max_values: 2,
       * });
       * ```
       * @example
       * Creating a select menu using setters and API data:
       * ```ts
       * const selectMenu = new UserSelectMenuBuilder({
       * 	custom_id: 'a cool select menu',
       * })
       * 	.setMinValues(1);
       * ```
       */
      constructor(data) {
        super({ ...data, type: ComponentType.UserSelect });
      }
      /**
       * Adds default users to this auto populated select menu.
       *
       * @param users - The users to add
       */
      addDefaultUsers(...users) {
        const normalizedValues = normalizeArray(users);
        optionsLengthValidator.parse((this.data.default_values?.length ?? 0) + normalizedValues.length);
        this.data.default_values ??= [];
        this.data.default_values.push(
          ...normalizedValues.map((id) => ({
            id,
            type: SelectMenuDefaultValueType.User
          }))
        );
        return this;
      }
      /**
       * Sets default users for this auto populated select menu.
       *
       * @param users - The users to set
       */
      setDefaultUsers(...users) {
        const normalizedValues = normalizeArray(users);
        optionsLengthValidator.parse(normalizedValues.length);
        this.data.default_values = normalizedValues.map((id) => ({
          id,
          type: SelectMenuDefaultValueType.User
        }));
        return this;
      }
    };
    TextInputBuilder = class extends ComponentBuilder {
      static {
        __name(this, "TextInputBuilder");
      }
      static {
        __name5(this, "TextInputBuilder");
      }
      /**
       * Creates a new text input from API data.
       *
       * @param data - The API data to create this text input with
       * @example
       * Creating a text input from an API data object:
       * ```ts
       * const textInput = new TextInputBuilder({
       * 	custom_id: 'a cool text input',
       * 	placeholder: 'Type something',
       * 	style: TextInputStyle.Short,
       * });
       * ```
       * @example
       * Creating a text input using setters and API data:
       * ```ts
       * const textInput = new TextInputBuilder({
       * 	placeholder: 'Type something else',
       * })
       * 	.setCustomId('woah')
       * 	.setStyle(TextInputStyle.Paragraph);
       * ```
       */
      constructor(data) {
        super({ type: ComponentType.TextInput, ...data });
      }
      /**
       * Sets the custom id for this text input.
       *
       * @param customId - The custom id to use
       */
      setCustomId(customId2) {
        this.data.custom_id = customIdValidator.parse(customId2);
        return this;
      }
      /**
       * Sets the label for this text input.
       *
       * @param label - The label to use
       * @deprecated Use a label builder to create a label (and optionally a description) instead.
       */
      setLabel(label) {
        this.data.label = labelValidator.parse(label);
        return this;
      }
      /**
       * Sets the style for this text input.
       *
       * @param style - The style to use
       */
      setStyle(style) {
        this.data.style = textInputStyleValidator.parse(style);
        return this;
      }
      /**
       * Sets the minimum length of text for this text input.
       *
       * @param minLength - The minimum length of text for this text input
       */
      setMinLength(minLength) {
        this.data.min_length = minLengthValidator.parse(minLength);
        return this;
      }
      /**
       * Sets the maximum length of text for this text input.
       *
       * @param maxLength - The maximum length of text for this text input
       */
      setMaxLength(maxLength) {
        this.data.max_length = maxLengthValidator.parse(maxLength);
        return this;
      }
      /**
       * Sets the placeholder for this text input.
       *
       * @param placeholder - The placeholder to use
       */
      setPlaceholder(placeholder) {
        this.data.placeholder = placeholderValidator2.parse(placeholder);
        return this;
      }
      /**
       * Sets the value for this text input.
       *
       * @param value - The value to use
       */
      setValue(value) {
        this.data.value = valueValidator.parse(value);
        return this;
      }
      /**
       * Sets whether this text input is required.
       *
       * @param required - Whether this text input is required
       */
      setRequired(required = true) {
        this.data.required = requiredValidator.parse(required);
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        validateRequiredParameters(this.data.custom_id, this.data.style);
        return {
          ...this.data
        };
      }
      /**
       * Whether this is equal to another structure.
       */
      equals(other) {
        if (isJSONEncodable(other)) {
          return (0, import_fast_deep_equal.default)(other.toJSON(), this.data);
        }
        return (0, import_fast_deep_equal.default)(other, this.data);
      }
    };
    Assertions_exports7 = {};
    __export2(Assertions_exports7, {
      labelPredicate: /* @__PURE__ */ __name(() => labelPredicate, "labelPredicate")
    });
    labelPredicate = s3.object({
      id: idValidator.optional(),
      type: s3.literal(ComponentType.Label),
      label: s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(45),
      description: s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100).optional(),
      component: s3.union([
        textInputPredicate,
        selectMenuUserPredicate,
        selectMenuRolePredicate,
        selectMenuMentionablePredicate,
        selectMenuChannelPredicate,
        selectMenuStringPredicate,
        fileUploadPredicate,
        checkboxPredicate,
        checkboxGroupPredicate,
        radioGroupPredicate
      ])
    }).setValidationEnabled(isValidationEnabled);
    LabelBuilder = class extends ComponentBuilder {
      static {
        __name(this, "LabelBuilder");
      }
      static {
        __name5(this, "LabelBuilder");
      }
      /**
       * @internal
       */
      data;
      /**
       * Creates a new label.
       *
       * @param data - The API data to create this label with
       * @example
       * Creating a label from an API data object:
       * ```ts
       * const label = new LabelBuilder({
       * 	label: "label",
       * 	component,
       * });
       * ```
       * @example
       * Creating a label using setters and API data:
       * ```ts
       * const label = new LabelBuilder({
       * 	label: 'label',
       * 	component,
       * }).setLabel('new text');
       * ```
       */
      constructor(data = {}) {
        super({ type: ComponentType.Label });
        const { component, ...rest } = data;
        this.data = {
          ...rest,
          component: component ? createComponentBuilder(component) : void 0,
          type: ComponentType.Label
        };
      }
      /**
       * Sets the label for this label.
       *
       * @param label - The label to use
       */
      setLabel(label) {
        this.data.label = label;
        return this;
      }
      /**
       * Sets the description for this label.
       *
       * @param description - The description to use
       */
      setDescription(description) {
        this.data.description = description;
        return this;
      }
      /**
       * Clears the description for this label.
       */
      clearDescription() {
        this.data.description = void 0;
        return this;
      }
      /**
       * Sets a string select menu component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setStringSelectMenuComponent(input) {
        this.data.component = resolveBuilder(input, StringSelectMenuBuilder);
        return this;
      }
      /**
       * Sets a user select menu component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setUserSelectMenuComponent(input) {
        this.data.component = resolveBuilder(input, UserSelectMenuBuilder);
        return this;
      }
      /**
       * Sets a role select menu component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setRoleSelectMenuComponent(input) {
        this.data.component = resolveBuilder(input, RoleSelectMenuBuilder);
        return this;
      }
      /**
       * Sets a mentionable select menu component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setMentionableSelectMenuComponent(input) {
        this.data.component = resolveBuilder(input, MentionableSelectMenuBuilder);
        return this;
      }
      /**
       * Sets a channel select menu component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setChannelSelectMenuComponent(input) {
        this.data.component = resolveBuilder(input, ChannelSelectMenuBuilder);
        return this;
      }
      /**
       * Sets a text input component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setTextInputComponent(input) {
        this.data.component = resolveBuilder(input, TextInputBuilder);
        return this;
      }
      /**
       * Sets a file upload component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setFileUploadComponent(input) {
        this.data.component = resolveBuilder(input, FileUploadBuilder);
        return this;
      }
      /**
       * Sets a checkbox component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setCheckboxComponent(input) {
        this.data.component = resolveBuilder(input, CheckboxBuilder);
        return this;
      }
      /**
       * Sets a checkbox group component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setCheckboxGroupComponent(input) {
        this.data.component = resolveBuilder(input, CheckboxGroupBuilder);
        return this;
      }
      /**
       * Sets a radio group component to this label.
       *
       * @param input - A function that returns a component builder or an already built builder
       */
      setRadioGroupComponent(input) {
        this.data.component = resolveBuilder(input, RadioGroupBuilder);
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        const { component, ...rest } = this.data;
        const data = {
          ...rest,
          // The label predicate validates the component.
          component: component?.toJSON()
        };
        labelPredicate.parse(data);
        return data;
      }
    };
    Assertions_exports8 = {};
    __export2(Assertions_exports8, {
      accessoryPredicate: /* @__PURE__ */ __name(() => accessoryPredicate, "accessoryPredicate"),
      assertReturnOfBuilder: /* @__PURE__ */ __name(() => assertReturnOfBuilder, "assertReturnOfBuilder"),
      containerColorPredicate: /* @__PURE__ */ __name(() => containerColorPredicate, "containerColorPredicate"),
      descriptionPredicate: /* @__PURE__ */ __name(() => descriptionPredicate2, "descriptionPredicate"),
      dividerPredicate: /* @__PURE__ */ __name(() => dividerPredicate, "dividerPredicate"),
      filePredicate: /* @__PURE__ */ __name(() => filePredicate, "filePredicate"),
      spacingPredicate: /* @__PURE__ */ __name(() => spacingPredicate, "spacingPredicate"),
      spoilerPredicate: /* @__PURE__ */ __name(() => spoilerPredicate, "spoilerPredicate"),
      textDisplayContentPredicate: /* @__PURE__ */ __name(() => textDisplayContentPredicate, "textDisplayContentPredicate"),
      unfurledMediaItemPredicate: /* @__PURE__ */ __name(() => unfurledMediaItemPredicate, "unfurledMediaItemPredicate"),
      validateComponentArray: /* @__PURE__ */ __name(() => validateComponentArray, "validateComponentArray")
    });
    ThumbnailBuilder = class extends ComponentBuilder {
      static {
        __name(this, "ThumbnailBuilder");
      }
      static {
        __name5(this, "ThumbnailBuilder");
      }
      /**
       * Creates a new thumbnail from API data.
       *
       * @param data - The API data to create this thumbnail with
       * @example
       * Creating a thumbnail from an API data object:
       * ```ts
       * const thumbnail = new ThumbnailBuilder({
       * 	description: 'some text',
       *  media: {
       *      url: 'https://cdn.discordapp.com/embed/avatars/4.png',
       *  },
       * });
       * ```
       * @example
       * Creating a thumbnail using setters and API data:
       * ```ts
       * const thumbnail = new ThumbnailBuilder({
       * 	media: {
       *      url: 'attachment://image.png',
       *  },
       * })
       * 	.setDescription('alt text');
       * ```
       */
      constructor(data = {}) {
        super({
          type: ComponentType.Thumbnail,
          ...data,
          media: data.media ? { url: data.media.url } : void 0
        });
      }
      /**
       * Sets the description of this thumbnail.
       *
       * @param description - The description to use
       */
      setDescription(description) {
        this.data.description = descriptionPredicate2.parse(description);
        return this;
      }
      /**
       * Clears the description of this thumbnail.
       */
      clearDescription() {
        this.data.description = void 0;
        return this;
      }
      /**
       * Sets the spoiler status of this thumbnail.
       *
       * @param spoiler - The spoiler status to use
       */
      setSpoiler(spoiler2 = true) {
        this.data.spoiler = spoilerPredicate.parse(spoiler2);
        return this;
      }
      /**
       * Sets the media URL of this thumbnail.
       *
       * @param url - The URL to use
       */
      setURL(url) {
        this.data.media = unfurledMediaItemPredicate.parse({ url });
        return this;
      }
      /**
       * {@inheritdoc ComponentBuilder.toJSON}
       */
      toJSON() {
        unfurledMediaItemPredicate.parse(this.data.media);
        return { ...this.data };
      }
    };
    unfurledMediaItemPredicate = s3.object({
      url: s3.string().url(
        { allowedProtocols: ["http:", "https:", "attachment:"] },
        { message: "Invalid protocol for media URL. Must be http:, https:, or attachment:" }
      )
    }).setValidationEnabled(isValidationEnabled);
    descriptionPredicate2 = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(1024).setValidationEnabled(isValidationEnabled);
    filePredicate = s3.object({
      url: s3.string().url({ allowedProtocols: ["attachment:"] }, { message: "Invalid protocol for file URL. Must be attachment:" })
    }).setValidationEnabled(isValidationEnabled);
    spoilerPredicate = s3.boolean();
    dividerPredicate = s3.boolean();
    spacingPredicate = s3.nativeEnum(SeparatorSpacingSize);
    textDisplayContentPredicate = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(4e3).setValidationEnabled(isValidationEnabled);
    accessoryPredicate = s3.instance(ButtonBuilder).or(s3.instance(ThumbnailBuilder)).setValidationEnabled(isValidationEnabled);
    containerColorPredicate = colorPredicate.nullish();
    __name(assertReturnOfBuilder, "assertReturnOfBuilder");
    __name5(assertReturnOfBuilder, "assertReturnOfBuilder");
    __name(validateComponentArray, "validateComponentArray");
    __name5(validateComponentArray, "validateComponentArray");
    FileBuilder = class extends ComponentBuilder {
      static {
        __name(this, "FileBuilder");
      }
      static {
        __name5(this, "FileBuilder");
      }
      /**
       * Creates a new file from API data.
       *
       * @param data - The API data to create this file with
       * @example
       * Creating a file from an API data object:
       * ```ts
       * const file = new FileBuilder({
       * 	spoiler: true,
       * 	file: {
       * 		url: 'attachment://file.png',
       * 	},
       * });
       * ```
       * @example
       * Creating a file using setters and API data:
       * ```ts
       * const file = new FileBuilder({
       * 	file: {
       * 		url: 'attachment://image.jpg',
       * 	},
       * })
       * 	.setSpoiler(false);
       * ```
       */
      constructor(data = {}) {
        super({ type: ComponentType.File, ...data, file: data.file ? { url: data.file.url } : void 0 });
      }
      /**
       * Sets the spoiler status of this file.
       *
       * @param spoiler - The spoiler status to use
       */
      setSpoiler(spoiler2 = true) {
        this.data.spoiler = spoilerPredicate.parse(spoiler2);
        return this;
      }
      /**
       * Sets the media URL of this file.
       *
       * @param url - The URL to use
       */
      setURL(url) {
        this.data.file = filePredicate.parse({ url });
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        filePredicate.parse(this.data.file);
        return { ...this.data, file: { ...this.data.file } };
      }
    };
    SeparatorBuilder = class extends ComponentBuilder {
      static {
        __name(this, "SeparatorBuilder");
      }
      static {
        __name5(this, "SeparatorBuilder");
      }
      /**
       * Creates a new separator from API data.
       *
       * @param data - The API data to create this separator with
       * @example
       * Creating a separator from an API data object:
       * ```ts
       * const separator = new SeparatorBuilder({
       * 	spacing: SeparatorSpacingSize.Small,
       *  divider: true,
       * });
       * ```
       * @example
       * Creating a separator using setters and API data:
       * ```ts
       * const separator = new SeparatorBuilder({
       * 	spacing: SeparatorSpacingSize.Large,
       * })
       * 	.setDivider(false);
       * ```
       */
      constructor(data = {}) {
        super({
          type: ComponentType.Separator,
          ...data
        });
      }
      /**
       * Sets whether this separator should show a divider line.
       *
       * @param divider - Whether to show a divider line
       */
      setDivider(divider = true) {
        this.data.divider = dividerPredicate.parse(divider);
        return this;
      }
      /**
       * Sets the spacing of this separator.
       *
       * @param spacing - The spacing to use
       */
      setSpacing(spacing) {
        this.data.spacing = spacingPredicate.parse(spacing);
        return this;
      }
      /**
       * Clears the spacing of this separator.
       */
      clearSpacing() {
        this.data.spacing = void 0;
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        return { ...this.data };
      }
    };
    TextDisplayBuilder = class extends ComponentBuilder {
      static {
        __name(this, "TextDisplayBuilder");
      }
      static {
        __name5(this, "TextDisplayBuilder");
      }
      /**
       * Creates a new text display from API data.
       *
       * @param data - The API data to create this text display with
       * @example
       * Creating a text display from an API data object:
       * ```ts
       * const textDisplay = new TextDisplayBuilder({
       * 	content: 'some text',
       * });
       * ```
       * @example
       * Creating a text display using setters and API data:
       * ```ts
       * const textDisplay = new TextDisplayBuilder({
       * 	content: 'old text',
       * })
       * 	.setContent('new text');
       * ```
       */
      constructor(data = {}) {
        super({
          type: ComponentType.TextDisplay,
          ...data
        });
      }
      /**
       * Sets the text of this text display.
       *
       * @param content - The text to use
       */
      setContent(content) {
        this.data.content = textDisplayContentPredicate.parse(content);
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        textDisplayContentPredicate.parse(this.data.content);
        return { ...this.data };
      }
    };
    ContainerBuilder = class extends ComponentBuilder {
      static {
        __name(this, "ContainerBuilder");
      }
      static {
        __name5(this, "ContainerBuilder");
      }
      /**
       * The components within this container.
       */
      components;
      /**
       * Creates a new container from API data.
       *
       * @param data - The API data to create this container with
       * @example
       * Creating a container from an API data object:
       * ```ts
       * const container = new ContainerBuilder({
       * 	components: [
       * 		{
       * 			content: "Some text here",
       * 			type: ComponentType.TextDisplay,
       * 		},
       * 	],
       * });
       * ```
       * @example
       * Creating a container using setters and API data:
       * ```ts
       * const container = new ContainerBuilder({
       * 	components: [
       * 		{
       * 			content: "# Heading",
       * 			type: ComponentType.TextDisplay,
       * 		},
       * 	],
       * })
       *  .addSeparatorComponents(separator)
       *  .addSectionComponents(section);
       * ```
       */
      constructor({ components: components6, ...data } = {}) {
        super({ type: ComponentType.Container, ...data });
        this.components = components6?.map((component) => createComponentBuilder(component)) ?? [];
      }
      /**
       * Sets the accent color of this container.
       *
       * @param color - The color to use
       */
      setAccentColor(color) {
        containerColorPredicate.parse(color);
        if (Array.isArray(color)) {
          const [red, green, blue] = color;
          this.data.accent_color = (red << 16) + (green << 8) + blue;
          return this;
        }
        this.data.accent_color = color;
        return this;
      }
      /**
       * Clears the accent color of this container.
       */
      clearAccentColor() {
        this.data.accent_color = void 0;
        return this;
      }
      /**
       * Adds action row components to this container.
       *
       * @param components - The action row components to add
       */
      addActionRowComponents(...components6) {
        this.components.push(
          ...normalizeArray(components6).map((component) => resolveBuilder(component, ActionRowBuilder))
        );
        return this;
      }
      /**
       * Adds file components to this container.
       *
       * @param components - The file components to add
       */
      addFileComponents(...components6) {
        this.components.push(...normalizeArray(components6).map((component) => resolveBuilder(component, FileBuilder)));
        return this;
      }
      /**
       * Adds media gallery components to this container.
       *
       * @param components - The media gallery components to add
       */
      addMediaGalleryComponents(...components6) {
        this.components.push(
          ...normalizeArray(components6).map((component) => resolveBuilder(component, MediaGalleryBuilder))
        );
        return this;
      }
      /**
       * Adds section components to this container.
       *
       * @param components - The section components to add
       */
      addSectionComponents(...components6) {
        this.components.push(...normalizeArray(components6).map((component) => resolveBuilder(component, SectionBuilder)));
        return this;
      }
      /**
       * Adds separator components to this container.
       *
       * @param components - The separator components to add
       */
      addSeparatorComponents(...components6) {
        this.components.push(...normalizeArray(components6).map((component) => resolveBuilder(component, SeparatorBuilder)));
        return this;
      }
      /**
       * Adds text display components to this container.
       *
       * @param components - The text display components to add
       */
      addTextDisplayComponents(...components6) {
        this.components.push(
          ...normalizeArray(components6).map((component) => resolveBuilder(component, TextDisplayBuilder))
        );
        return this;
      }
      /**
       * Removes, replaces, or inserts components for this container.
       *
       * @param index - The index to start removing, replacing or inserting components
       * @param deleteCount - The amount of components to remove
       * @param components - The components to set
       */
      spliceComponents(index, deleteCount, ...components6) {
        this.components.splice(
          index,
          deleteCount,
          ...normalizeArray(components6).map(
            (component) => component instanceof ComponentBuilder ? component : createComponentBuilder(component)
          )
        );
        return this;
      }
      /**
       * Sets the spoiler status of this container.
       *
       * @param spoiler - The spoiler status to use
       */
      setSpoiler(spoiler2 = true) {
        this.data.spoiler = spoilerPredicate.parse(spoiler2);
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        return {
          ...this.data,
          components: this.components.map((component) => component.toJSON())
        };
      }
    };
    MediaGalleryItemBuilder = class {
      static {
        __name(this, "MediaGalleryItemBuilder");
      }
      static {
        __name5(this, "MediaGalleryItemBuilder");
      }
      /**
       * The API data associated with this media gallery item.
       */
      data;
      /**
       * Creates a new media gallery item from API data.
       *
       * @param data - The API data to create this media gallery item with
       * @example
       * Creating a media gallery item from an API data object:
       * ```ts
       * const item = new MediaGalleryItemBuilder({
       * 	description: "Some text here",
       * 	media: {
       * 		url: 'https://cdn.discordapp.com/embed/avatars/2.png',
       * 	},
       * });
       * ```
       * @example
       * Creating a media gallery item using setters and API data:
       * ```ts
       * const item = new MediaGalleryItemBuilder({
       * 	media: {
       * 		url: 'https://cdn.discordapp.com/embed/avatars/5.png',
       * 	},
       * })
       * 	.setDescription("alt text");
       * ```
       */
      constructor(data = {}) {
        this.data = data;
      }
      /**
       * Sets the description of this media gallery item.
       *
       * @param description - The description to use
       */
      setDescription(description) {
        this.data.description = descriptionPredicate2.parse(description);
        return this;
      }
      /**
       * Clears the description of this media gallery item.
       */
      clearDescription() {
        this.data.description = void 0;
        return this;
      }
      /**
       * Sets the spoiler status of this media gallery item.
       *
       * @param spoiler - The spoiler status to use
       */
      setSpoiler(spoiler2 = true) {
        this.data.spoiler = spoilerPredicate.parse(spoiler2);
        return this;
      }
      /**
       * Sets the media URL of this media gallery item.
       *
       * @param url - The URL to use
       */
      setURL(url) {
        this.data.media = unfurledMediaItemPredicate.parse({ url });
        return this;
      }
      /**
       * Serializes this builder to API-compatible JSON data.
       *
       * @remarks
       * This method runs validations on the data before serializing it.
       * As such, it may throw an error if the data is invalid.
       */
      toJSON() {
        unfurledMediaItemPredicate.parse(this.data.media);
        return { ...this.data };
      }
    };
    MediaGalleryBuilder = class extends ComponentBuilder {
      static {
        __name(this, "MediaGalleryBuilder");
      }
      static {
        __name5(this, "MediaGalleryBuilder");
      }
      /**
       * The components within this container.
       */
      items;
      /**
       * Creates a new media gallery from API data.
       *
       * @param data - The API data to create this media gallery with
       * @example
       * Creating a media gallery from an API data object:
       * ```ts
       * const mediaGallery = new MediaGalleryBuilder({
       * 	items: [
       * 		{
       * 			description: "Some text here",
       * 			media: {
       * 				url: 'https://cdn.discordapp.com/embed/avatars/2.png',
       * 			},
       * 		},
       * 	],
       * });
       * ```
       * @example
       * Creating a media gallery using setters and API data:
       * ```ts
       * const mediaGallery = new MediaGalleryBuilder({
       * 	items: [
       * 		{
       * 			description: "alt text",
       * 			media: {
       * 				url: 'https://cdn.discordapp.com/embed/avatars/5.png',
       * 			},
       * 		},
       * 	],
       * })
       * 	.addItems(item2, item3);
       * ```
       */
      constructor({ items, ...data } = {}) {
        super({ type: ComponentType.MediaGallery, ...data });
        this.items = items?.map((item) => new MediaGalleryItemBuilder(item)) ?? [];
      }
      /**
       * Adds items to this media gallery.
       *
       * @param items - The items to add
       */
      addItems(...items) {
        this.items.push(
          ...normalizeArray(items).map((input) => {
            const result = resolveBuilder(input, MediaGalleryItemBuilder);
            assertReturnOfBuilder(result, MediaGalleryItemBuilder);
            return result;
          })
        );
        return this;
      }
      /**
       * Removes, replaces, or inserts media gallery items for this media gallery.
       *
       * @param index - The index to start removing, replacing or inserting items
       * @param deleteCount - The amount of items to remove
       * @param items - The items to insert
       */
      spliceItems(index, deleteCount, ...items) {
        this.items.splice(
          index,
          deleteCount,
          ...normalizeArray(items).map((input) => {
            const result = resolveBuilder(input, MediaGalleryItemBuilder);
            assertReturnOfBuilder(result, MediaGalleryItemBuilder);
            return result;
          })
        );
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        validateComponentArray(this.items, 1, 10, MediaGalleryItemBuilder);
        return {
          ...this.data,
          items: this.items.map((item) => item.toJSON())
        };
      }
    };
    SectionBuilder = class extends ComponentBuilder {
      static {
        __name(this, "SectionBuilder");
      }
      static {
        __name5(this, "SectionBuilder");
      }
      /**
       * The components within this section.
       */
      components;
      /**
       * The accessory of this section.
       */
      accessory;
      /**
       * Creates a new section from API data.
       *
       * @param data - The API data to create this section with
       * @example
       * Creating a section from an API data object:
       * ```ts
       * const section = new SectionBuilder({
       * 	components: [
       * 		{
       * 			content: "Some text here",
       * 			type: ComponentType.TextDisplay,
       * 		},
       * 	],
       *  accessory: {
       *      media: {
       *          url: 'https://cdn.discordapp.com/embed/avatars/3.png',
       *      },
       *  }
       * });
       * ```
       * @example
       * Creating a section using setters and API data:
       * ```ts
       * const section = new SectionBuilder({
       * 	components: [
       * 		{
       * 			content: "# Heading",
       * 			type: ComponentType.TextDisplay,
       * 		},
       * 	],
       * })
       * 	.setPrimaryButtonAccessory(button);
       * ```
       */
      constructor({ components: components6, accessory, ...data } = {}) {
        super({ type: ComponentType.Section, ...data });
        this.components = components6?.map((component) => createComponentBuilder(component)) ?? [];
        this.accessory = accessory ? createComponentBuilder(accessory) : void 0;
      }
      /**
       * Sets the accessory of this section to a button.
       *
       * @param accessory - The accessory to use
       */
      setButtonAccessory(accessory) {
        Reflect.set(this, "accessory", accessoryPredicate.parse(resolveBuilder(accessory, ButtonBuilder)));
        return this;
      }
      /**
       * Sets the accessory of this section to a thumbnail.
       *
       * @param accessory - The accessory to use
       */
      setThumbnailAccessory(accessory) {
        Reflect.set(this, "accessory", accessoryPredicate.parse(resolveBuilder(accessory, ThumbnailBuilder)));
        return this;
      }
      /**
       * Adds text display components to this section.
       *
       * @param components - The text display components to add
       */
      addTextDisplayComponents(...components6) {
        this.components.push(
          ...normalizeArray(components6).map((input) => {
            const result = resolveBuilder(input, TextDisplayBuilder);
            assertReturnOfBuilder(result, TextDisplayBuilder);
            return result;
          })
        );
        return this;
      }
      /**
       * Removes, replaces, or inserts text display components for this section.
       *
       * @param index - The index to start removing, replacing or inserting text display components
       * @param deleteCount - The amount of text display components to remove
       * @param components - The text display components to insert
       */
      spliceTextDisplayComponents(index, deleteCount, ...components6) {
        this.components.splice(
          index,
          deleteCount,
          ...normalizeArray(components6).map((input) => {
            const result = resolveBuilder(input, TextDisplayBuilder);
            assertReturnOfBuilder(result, TextDisplayBuilder);
            return result;
          })
        );
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        validateComponentArray(this.components, 1, 3, TextDisplayBuilder);
        return {
          ...this.data,
          components: this.components.map((component) => component.toJSON()),
          accessory: accessoryPredicate.parse(this.accessory).toJSON()
        };
      }
    };
    __name(createComponentBuilder, "createComponentBuilder");
    __name5(createComponentBuilder, "createComponentBuilder");
    __name(isBuilder, "isBuilder");
    __name5(isBuilder, "isBuilder");
    __name(resolveBuilder, "resolveBuilder");
    __name5(resolveBuilder, "resolveBuilder");
    ActionRowBuilder = class extends ComponentBuilder {
      static {
        __name(this, "ActionRowBuilder");
      }
      static {
        __name5(this, "ActionRowBuilder");
      }
      /**
       * The components within this action row.
       */
      components;
      /**
       * Creates a new action row from API data.
       *
       * @param data - The API data to create this action row with
       * @example
       * Creating an action row from an API data object:
       * ```ts
       * const actionRow = new ActionRowBuilder({
       * 	components: [
       * 		{
       * 			custom_id: "custom id",
       * 			label: "Type something",
       * 			style: TextInputStyle.Short,
       * 			type: ComponentType.TextInput,
       * 		},
       * 	],
       * });
       * ```
       * @example
       * Creating an action row using setters and API data:
       * ```ts
       * const actionRow = new ActionRowBuilder({
       * 	components: [
       * 		{
       * 			custom_id: "custom id",
       * 			label: "Click me",
       * 			style: ButtonStyle.Primary,
       * 			type: ComponentType.Button,
       * 		},
       * 	],
       * })
       * 	.addComponents(button2, button3);
       * ```
       */
      constructor({ components: components6, ...data } = {}) {
        super({ type: ComponentType.ActionRow, ...data });
        this.components = components6?.map((component) => createComponentBuilder(component)) ?? [];
      }
      /**
       * Adds components to this action row.
       *
       * @param components - The components to add
       */
      addComponents(...components6) {
        this.components.push(...normalizeArray(components6));
        return this;
      }
      /**
       * Sets components for this action row.
       *
       * @param components - The components to set
       */
      setComponents(...components6) {
        this.components.splice(0, this.components.length, ...normalizeArray(components6));
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        return {
          ...this.data,
          components: this.components.map((component) => component.toJSON())
        };
      }
    };
    Assertions_exports9 = {};
    __export2(Assertions_exports9, {
      componentsValidator: /* @__PURE__ */ __name(() => componentsValidator, "componentsValidator"),
      titleValidator: /* @__PURE__ */ __name(() => titleValidator, "titleValidator"),
      validateRequiredParameters: /* @__PURE__ */ __name(() => validateRequiredParameters2, "validateRequiredParameters")
    });
    titleValidator = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(45).setValidationEnabled(isValidationEnabled);
    componentsValidator = s3.union([s3.instance(ActionRowBuilder), s3.instance(LabelBuilder), s3.instance(TextDisplayBuilder)]).array().lengthGreaterThanOrEqual(1).setValidationEnabled(isValidationEnabled);
    __name(validateRequiredParameters2, "validateRequiredParameters2");
    __name5(validateRequiredParameters2, "validateRequiredParameters");
    ModalBuilder = class {
      static {
        __name(this, "ModalBuilder");
      }
      static {
        __name5(this, "ModalBuilder");
      }
      /**
       * The API data associated with this modal.
       */
      data;
      /**
       * The components within this modal.
       */
      components = [];
      /**
       * Creates a new modal from API data.
       *
       * @param data - The API data to create this modal with
       */
      constructor({ components: components6, ...data } = {}) {
        this.data = { ...data };
        this.components = components6?.map((component) => createComponentBuilder(component)) ?? [];
      }
      /**
       * Sets the title of this modal.
       *
       * @param title - The title to use
       */
      setTitle(title) {
        this.data.title = titleValidator.parse(title);
        return this;
      }
      /**
       * Sets the custom id of this modal.
       *
       * @param customId - The custom id to use
       */
      setCustomId(customId2) {
        this.data.custom_id = customIdValidator.parse(customId2);
        return this;
      }
      /**
       * Adds components to this modal.
       *
       * @param components - The components to add
       * @deprecated Use {@link ModalBuilder.addLabelComponents} or {@link ModalBuilder.addTextDisplayComponents} instead
       */
      addComponents(...components6) {
        this.components.push(
          ...normalizeArray(components6).map((component, idx) => {
            if (component instanceof ActionRowBuilder || component instanceof LabelBuilder || component instanceof TextDisplayBuilder) {
              return component;
            }
            if (component instanceof TextInputBuilder) {
              return new ActionRowBuilder().addComponents(component);
            }
            if ("type" in component) {
              if (component.type === ComponentType.ActionRow) {
                return new ActionRowBuilder(component);
              }
              if (component.type === ComponentType.Label) {
                return new LabelBuilder(component);
              }
              if (component.type === ComponentType.TextDisplay) {
                return new TextDisplayBuilder(component);
              }
              if (component.type === ComponentType.TextInput) {
                return new ActionRowBuilder().addComponents(
                  new TextInputBuilder(component)
                );
              }
            }
            throw new TypeError(`Invalid component passed in ModalBuilder.addComponents at index ${idx}!`);
          })
        );
        return this;
      }
      /**
       * Adds label components to this modal.
       *
       * @param components - The components to add
       */
      addLabelComponents(...components6) {
        const normalized = normalizeArray(components6);
        const resolved = normalized.map((label) => resolveBuilder(label, LabelBuilder));
        this.components.push(...resolved);
        return this;
      }
      /**
       * Adds text display components to this modal.
       *
       * @param components - The components to add
       */
      addTextDisplayComponents(...components6) {
        const normalized = normalizeArray(components6);
        const resolved = normalized.map((row2) => resolveBuilder(row2, TextDisplayBuilder));
        this.components.push(...resolved);
        return this;
      }
      /**
       * Adds action rows to this modal.
       *
       * @param components - The components to add
       * @deprecated Use {@link ModalBuilder.addLabelComponents} instead
       */
      addActionRowComponents(...components6) {
        const normalized = normalizeArray(components6);
        const resolved = normalized.map((row2) => resolveBuilder(row2, ActionRowBuilder));
        this.components.push(...resolved);
        return this;
      }
      /**
       * Sets the labels for this modal.
       *
       * @param components - The components to set
       */
      setLabelComponents(...components6) {
        const normalized = normalizeArray(components6);
        this.spliceLabelComponents(0, this.components.length, ...normalized);
        return this;
      }
      /**
       * Removes, replaces, or inserts labels for this modal.
       *
       * @remarks
       * This method behaves similarly
       * to {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/splice | Array.prototype.splice()}.
       * The maximum amount of labels that can be added is 5.
       *
       * It's useful for modifying and adjusting order of the already-existing labels of a modal.
       * @example
       * Remove the first label:
       * ```ts
       * modal.spliceLabelComponents(0, 1);
       * ```
       * @example
       * Remove the first n labels:
       * ```ts
       * const n = 4;
       * modal.spliceLabelComponents(0, n);
       * ```
       * @example
       * Remove the last label:
       * ```ts
       * modal.spliceLabelComponents(-1, 1);
       * ```
       * @param index - The index to start at
       * @param deleteCount - The number of labels to remove
       * @param labels - The replacing label objects
       */
      spliceLabelComponents(index, deleteCount, ...labels) {
        const resolved = labels.map((label) => resolveBuilder(label, LabelBuilder));
        this.components.splice(index, deleteCount, ...resolved);
        return this;
      }
      /**
       * Sets components for this modal.
       *
       * @param components - The components to set
       * @deprecated Use {@link ModalBuilder.setLabelComponents} instead
       */
      setComponents(...components6) {
        this.components.splice(0, this.components.length, ...normalizeArray(components6));
        return this;
      }
      /**
       * {@inheritDoc ComponentBuilder.toJSON}
       */
      toJSON() {
        validateRequiredParameters2(this.data.custom_id, this.data.title, this.components);
        return {
          ...this.data,
          components: this.components.map((component) => component.toJSON())
        };
      }
    };
    Assertions_exports10 = {};
    __export2(Assertions_exports10, {
      assertReturnOfBuilder: /* @__PURE__ */ __name(() => assertReturnOfBuilder2, "assertReturnOfBuilder"),
      contextsPredicate: /* @__PURE__ */ __name(() => contextsPredicate, "contextsPredicate"),
      integrationTypesPredicate: /* @__PURE__ */ __name(() => integrationTypesPredicate, "integrationTypesPredicate"),
      localizationMapPredicate: /* @__PURE__ */ __name(() => localizationMapPredicate, "localizationMapPredicate"),
      validateChoicesLength: /* @__PURE__ */ __name(() => validateChoicesLength, "validateChoicesLength"),
      validateDMPermission: /* @__PURE__ */ __name(() => validateDMPermission, "validateDMPermission"),
      validateDefaultMemberPermissions: /* @__PURE__ */ __name(() => validateDefaultMemberPermissions, "validateDefaultMemberPermissions"),
      validateDefaultPermission: /* @__PURE__ */ __name(() => validateDefaultPermission, "validateDefaultPermission"),
      validateDescription: /* @__PURE__ */ __name(() => validateDescription, "validateDescription"),
      validateLocale: /* @__PURE__ */ __name(() => validateLocale, "validateLocale"),
      validateLocalizationMap: /* @__PURE__ */ __name(() => validateLocalizationMap, "validateLocalizationMap"),
      validateMaxOptionsLength: /* @__PURE__ */ __name(() => validateMaxOptionsLength, "validateMaxOptionsLength"),
      validateNSFW: /* @__PURE__ */ __name(() => validateNSFW, "validateNSFW"),
      validateName: /* @__PURE__ */ __name(() => validateName, "validateName"),
      validateRequired: /* @__PURE__ */ __name(() => validateRequired, "validateRequired"),
      validateRequiredParameters: /* @__PURE__ */ __name(() => validateRequiredParameters3, "validateRequiredParameters")
    });
    namePredicate = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(32).regex(/^[\p{Ll}\p{Lm}\p{Lo}\p{N}\p{sc=Devanagari}\p{sc=Thai}_-]+$/u).setValidationEnabled(isValidationEnabled);
    __name(validateName, "validateName");
    __name5(validateName, "validateName");
    descriptionPredicate3 = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100).setValidationEnabled(isValidationEnabled);
    localePredicate = s3.nativeEnum(Locale);
    __name(validateDescription, "validateDescription");
    __name5(validateDescription, "validateDescription");
    maxArrayLengthPredicate = s3.unknown().array().lengthLessThanOrEqual(25).setValidationEnabled(isValidationEnabled);
    __name(validateLocale, "validateLocale");
    __name5(validateLocale, "validateLocale");
    __name(validateMaxOptionsLength, "validateMaxOptionsLength");
    __name5(validateMaxOptionsLength, "validateMaxOptionsLength");
    __name(validateRequiredParameters3, "validateRequiredParameters3");
    __name5(validateRequiredParameters3, "validateRequiredParameters");
    booleanPredicate = s3.boolean();
    __name(validateDefaultPermission, "validateDefaultPermission");
    __name5(validateDefaultPermission, "validateDefaultPermission");
    __name(validateRequired, "validateRequired");
    __name5(validateRequired, "validateRequired");
    choicesLengthPredicate = s3.number().lessThanOrEqual(25).setValidationEnabled(isValidationEnabled);
    __name(validateChoicesLength, "validateChoicesLength");
    __name5(validateChoicesLength, "validateChoicesLength");
    __name(assertReturnOfBuilder2, "assertReturnOfBuilder2");
    __name5(assertReturnOfBuilder2, "assertReturnOfBuilder");
    localizationMapPredicate = s3.object(Object.fromEntries(Object.values(Locale).map((locale) => [locale, s3.string().nullish()]))).strict().nullish().setValidationEnabled(isValidationEnabled);
    __name(validateLocalizationMap, "validateLocalizationMap");
    __name5(validateLocalizationMap, "validateLocalizationMap");
    dmPermissionPredicate = s3.boolean().nullish();
    __name(validateDMPermission, "validateDMPermission");
    __name5(validateDMPermission, "validateDMPermission");
    memberPermissionPredicate = s3.union([
      s3.bigint().transform((value) => value.toString()),
      s3.number().safeInt().transform((value) => value.toString()),
      s3.string().regex(/^\d+$/)
    ]).nullish();
    __name(validateDefaultMemberPermissions, "validateDefaultMemberPermissions");
    __name5(validateDefaultMemberPermissions, "validateDefaultMemberPermissions");
    __name(validateNSFW, "validateNSFW");
    __name5(validateNSFW, "validateNSFW");
    contextsPredicate = s3.array(
      s3.nativeEnum(InteractionContextType).setValidationEnabled(isValidationEnabled)
    );
    integrationTypesPredicate = s3.array(
      s3.nativeEnum(ApplicationIntegrationType).setValidationEnabled(isValidationEnabled)
    );
    SharedNameAndDescription = class {
      static {
        __name(this, "SharedNameAndDescription");
      }
      static {
        __name5(this, "SharedNameAndDescription");
      }
      /**
       * The name of this command.
       */
      name;
      /**
       * The name localizations of this command.
       */
      name_localizations;
      /**
       * The description of this command.
       */
      description;
      /**
       * The description localizations of this command.
       */
      description_localizations;
      /**
       * Sets the name of this command.
       *
       * @param name - The name to use
       */
      setName(name) {
        validateName(name);
        Reflect.set(this, "name", name);
        return this;
      }
      /**
       * Sets the description of this command.
       *
       * @param description - The description to use
       */
      setDescription(description) {
        validateDescription(description);
        Reflect.set(this, "description", description);
        return this;
      }
      /**
       * Sets a name localization for this command.
       *
       * @param locale - The locale to set
       * @param localizedName - The localized name for the given `locale`
       */
      setNameLocalization(locale, localizedName) {
        if (!this.name_localizations) {
          Reflect.set(this, "name_localizations", {});
        }
        const parsedLocale = validateLocale(locale);
        if (localizedName === null) {
          this.name_localizations[parsedLocale] = null;
          return this;
        }
        validateName(localizedName);
        this.name_localizations[parsedLocale] = localizedName;
        return this;
      }
      /**
       * Sets the name localizations for this command.
       *
       * @param localizedNames - The object of localized names to set
       */
      setNameLocalizations(localizedNames) {
        if (localizedNames === null) {
          Reflect.set(this, "name_localizations", null);
          return this;
        }
        Reflect.set(this, "name_localizations", {});
        for (const args of Object.entries(localizedNames)) {
          this.setNameLocalization(...args);
        }
        return this;
      }
      /**
       * Sets a description localization for this command.
       *
       * @param locale - The locale to set
       * @param localizedDescription - The localized description for the given locale
       */
      setDescriptionLocalization(locale, localizedDescription) {
        if (!this.description_localizations) {
          Reflect.set(this, "description_localizations", {});
        }
        const parsedLocale = validateLocale(locale);
        if (localizedDescription === null) {
          this.description_localizations[parsedLocale] = null;
          return this;
        }
        validateDescription(localizedDescription);
        this.description_localizations[parsedLocale] = localizedDescription;
        return this;
      }
      /**
       * Sets the description localizations for this command.
       *
       * @param localizedDescriptions - The object of localized descriptions to set
       */
      setDescriptionLocalizations(localizedDescriptions) {
        if (localizedDescriptions === null) {
          Reflect.set(this, "description_localizations", null);
          return this;
        }
        Reflect.set(this, "description_localizations", {});
        for (const args of Object.entries(localizedDescriptions)) {
          this.setDescriptionLocalization(...args);
        }
        return this;
      }
    };
    SharedSlashCommand = class {
      static {
        __name(this, "SharedSlashCommand");
      }
      static {
        __name5(this, "SharedSlashCommand");
      }
      name = void 0;
      name_localizations;
      description = void 0;
      description_localizations;
      options = [];
      contexts;
      /**
       * @deprecated Use {@link SharedSlashCommand.setDefaultMemberPermissions} or {@link SharedSlashCommand.setDMPermission} instead.
       */
      default_permission = void 0;
      default_member_permissions = void 0;
      /**
       * @deprecated Use {@link SharedSlashCommand.contexts} instead.
       */
      dm_permission = void 0;
      integration_types;
      nsfw = void 0;
      /**
       * Sets the contexts of this command.
       *
       * @param contexts - The contexts
       */
      setContexts(...contexts) {
        Reflect.set(this, "contexts", contextsPredicate.parse(normalizeArray(contexts)));
        return this;
      }
      /**
       * Sets the integration types of this command.
       *
       * @param integrationTypes - The integration types
       */
      setIntegrationTypes(...integrationTypes) {
        Reflect.set(this, "integration_types", integrationTypesPredicate.parse(normalizeArray(integrationTypes)));
        return this;
      }
      /**
       * Sets whether the command is enabled by default when the application is added to a guild.
       *
       * @remarks
       * If set to `false`, you will have to later `PUT` the permissions for this command.
       * @param value - Whether or not to enable this command by default
       * @see {@link https://discord.com/developers/docs/interactions/application-commands#permissions}
       * @deprecated Use {@link SharedSlashCommand.setDefaultMemberPermissions} or {@link SharedSlashCommand.setDMPermission} instead.
       */
      setDefaultPermission(value) {
        validateDefaultPermission(value);
        Reflect.set(this, "default_permission", value);
        return this;
      }
      /**
       * Sets the default permissions a member should have in order to run the command.
       *
       * @remarks
       * You can set this to `'0'` to disable the command by default.
       * @param permissions - The permissions bit field to set
       * @see {@link https://discord.com/developers/docs/interactions/application-commands#permissions}
       */
      setDefaultMemberPermissions(permissions) {
        const permissionValue = validateDefaultMemberPermissions(permissions);
        Reflect.set(this, "default_member_permissions", permissionValue);
        return this;
      }
      /**
       * Sets if the command is available in direct messages with the application.
       *
       * @remarks
       * By default, commands are visible. This method is only for global commands.
       * @param enabled - Whether the command should be enabled in direct messages
       * @see {@link https://discord.com/developers/docs/interactions/application-commands#permissions}
       * @deprecated
       * Use {@link SharedSlashCommand.setContexts} instead.
       */
      setDMPermission(enabled) {
        validateDMPermission(enabled);
        Reflect.set(this, "dm_permission", enabled);
        return this;
      }
      /**
       * Sets whether this command is NSFW.
       *
       * @param nsfw - Whether this command is NSFW
       */
      setNSFW(nsfw = true) {
        validateNSFW(nsfw);
        Reflect.set(this, "nsfw", nsfw);
        return this;
      }
      /**
       * Serializes this builder to API-compatible JSON data.
       *
       * @remarks
       * This method runs validations on the data before serializing it.
       * As such, it may throw an error if the data is invalid.
       */
      toJSON() {
        validateRequiredParameters3(this.name, this.description, this.options);
        validateLocalizationMap(this.name_localizations);
        validateLocalizationMap(this.description_localizations);
        return {
          ...this,
          type: ApplicationCommandType.ChatInput,
          options: this.options.map((option) => option.toJSON())
        };
      }
    };
    ApplicationCommandOptionBase = class extends SharedNameAndDescription {
      static {
        __name(this, "ApplicationCommandOptionBase");
      }
      static {
        __name5(this, "ApplicationCommandOptionBase");
      }
      /**
       * Whether this option is required.
       *
       * @defaultValue `false`
       */
      required = false;
      /**
       * Sets whether this option is required.
       *
       * @param required - Whether this option should be required
       */
      setRequired(required) {
        validateRequired(required);
        Reflect.set(this, "required", required);
        return this;
      }
      /**
       * This method runs required validators on this builder.
       */
      runRequiredValidations() {
        validateRequiredParameters3(this.name, this.description, []);
        validateLocalizationMap(this.name_localizations);
        validateLocalizationMap(this.description_localizations);
        validateRequired(this.required);
      }
    };
    SlashCommandAttachmentOption = class extends ApplicationCommandOptionBase {
      static {
        __name(this, "SlashCommandAttachmentOption");
      }
      static {
        __name5(this, "SlashCommandAttachmentOption");
      }
      /**
       * The type of this option.
       */
      type = ApplicationCommandOptionType.Attachment;
      /**
       * The file types allowed for this attachment option.
       */
      file_types;
      /**
       * Adds file types allowed for this attachment option.
       *
       * @remarks
       * When specifying only extensions, include `.jpg` for image uploads and both `.mp4` and `.mov`
       * for video uploads due to mobile platform limitations.
       * @param fileTypes - The file groups or dot-prefixed extensions to allow
       */
      addFileTypes(...fileTypes) {
        const normalizedFileTypes = normalizeArray(fileTypes);
        fileUploadTypesValidator.parse([...this.file_types ?? [], ...normalizedFileTypes]);
        if (this.file_types === void 0) {
          Reflect.set(this, "file_types", []);
        }
        this.file_types.push(...normalizedFileTypes);
        return this;
      }
      /**
       * Sets the file types allowed for this attachment option.
       *
       * @remarks
       * When specifying only extensions, include `.jpg` for image uploads and both `.mp4` and `.mov`
       * for video uploads due to mobile platform limitations.
       * @param fileTypes - The file groups or dot-prefixed extensions to allow
       */
      setFileTypes(...fileTypes) {
        const normalizedFileTypes = normalizeArray(fileTypes);
        fileUploadTypesValidator.parse(normalizedFileTypes);
        Reflect.set(this, "file_types", normalizedFileTypes);
        return this;
      }
      /**
       * Clears the file types allowed for this attachment option.
       */
      clearFileTypes() {
        Reflect.set(this, "file_types", void 0);
        return this;
      }
      /**
       * {@inheritDoc ApplicationCommandOptionBase.toJSON}
       */
      toJSON() {
        this.runRequiredValidations();
        return { ...this };
      }
    };
    SlashCommandBooleanOption = class extends ApplicationCommandOptionBase {
      static {
        __name(this, "SlashCommandBooleanOption");
      }
      static {
        __name5(this, "SlashCommandBooleanOption");
      }
      /**
       * The type of this option.
       */
      type = ApplicationCommandOptionType.Boolean;
      /**
       * {@inheritDoc ApplicationCommandOptionBase.toJSON}
       */
      toJSON() {
        this.runRequiredValidations();
        return { ...this };
      }
    };
    allowedChannelTypes = [
      ChannelType.GuildText,
      ChannelType.GuildVoice,
      ChannelType.GuildCategory,
      ChannelType.GuildAnnouncement,
      ChannelType.AnnouncementThread,
      ChannelType.PublicThread,
      ChannelType.PrivateThread,
      ChannelType.GuildStageVoice,
      ChannelType.GuildForum,
      ChannelType.GuildMedia
    ];
    channelTypesPredicate = s3.array(s3.union(allowedChannelTypes.map((type) => s3.literal(type))));
    ApplicationCommandOptionChannelTypesMixin = class {
      static {
        __name(this, "ApplicationCommandOptionChannelTypesMixin");
      }
      static {
        __name5(this, "ApplicationCommandOptionChannelTypesMixin");
      }
      /**
       * The channel types of this option.
       */
      channel_types;
      /**
       * Adds channel types to this option.
       *
       * @param channelTypes - The channel types
       */
      addChannelTypes(...channelTypes) {
        if (this.channel_types === void 0) {
          Reflect.set(this, "channel_types", []);
        }
        this.channel_types.push(...channelTypesPredicate.parse(normalizeArray(channelTypes)));
        return this;
      }
    };
    SlashCommandChannelOption = class extends ApplicationCommandOptionBase {
      static {
        __name(this, "SlashCommandChannelOption");
      }
      /**
       * The type of this option.
       */
      type = ApplicationCommandOptionType.Channel;
      /**
       * {@inheritDoc ApplicationCommandOptionBase.toJSON}
       */
      toJSON() {
        this.runRequiredValidations();
        return { ...this };
      }
    };
    __name5(SlashCommandChannelOption, "SlashCommandChannelOption");
    SlashCommandChannelOption = __decorateClass([
      mix(ApplicationCommandOptionChannelTypesMixin)
    ], SlashCommandChannelOption);
    ApplicationCommandNumericOptionMinMaxValueMixin = class {
      static {
        __name(this, "ApplicationCommandNumericOptionMinMaxValueMixin");
      }
      static {
        __name5(this, "ApplicationCommandNumericOptionMinMaxValueMixin");
      }
      /**
       * The maximum value of this option.
       */
      max_value;
      /**
       * The minimum value of this option.
       */
      min_value;
    };
    booleanPredicate2 = s3.boolean();
    ApplicationCommandOptionWithAutocompleteMixin = class {
      static {
        __name(this, "ApplicationCommandOptionWithAutocompleteMixin");
      }
      static {
        __name5(this, "ApplicationCommandOptionWithAutocompleteMixin");
      }
      /**
       * Whether this option utilizes autocomplete.
       */
      autocomplete;
      /**
       * The type of this option.
       *
       * @privateRemarks Since this is present and this is a mixin, this is needed.
       */
      type;
      /**
       * Whether this option uses autocomplete.
       *
       * @param autocomplete - Whether this option should use autocomplete
       */
      setAutocomplete(autocomplete) {
        booleanPredicate2.parse(autocomplete);
        if (autocomplete && "choices" in this && Array.isArray(this.choices) && this.choices.length > 0) {
          throw new RangeError("Autocomplete and choices are mutually exclusive to each other.");
        }
        Reflect.set(this, "autocomplete", autocomplete);
        return this;
      }
    };
    stringPredicate = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(100);
    numberPredicate = s3.number().greaterThan(Number.NEGATIVE_INFINITY).lessThan(Number.POSITIVE_INFINITY);
    choicesPredicate = s3.object({
      name: stringPredicate,
      name_localizations: localizationMapPredicate,
      value: s3.union([stringPredicate, numberPredicate])
    }).array();
    ApplicationCommandOptionWithChoicesMixin = class {
      static {
        __name(this, "ApplicationCommandOptionWithChoicesMixin");
      }
      static {
        __name5(this, "ApplicationCommandOptionWithChoicesMixin");
      }
      /**
       * The choices of this option.
       */
      choices;
      /**
       * The type of this option.
       *
       * @privateRemarks Since this is present and this is a mixin, this is needed.
       */
      type;
      /**
       * Adds multiple choices to this option.
       *
       * @param choices - The choices to add
       */
      addChoices(...choices2) {
        const normalizedChoices = normalizeArray(choices2);
        if (normalizedChoices.length > 0 && "autocomplete" in this && this.autocomplete) {
          throw new RangeError("Autocomplete and choices are mutually exclusive to each other.");
        }
        choicesPredicate.parse(normalizedChoices);
        if (this.choices === void 0) {
          Reflect.set(this, "choices", []);
        }
        validateChoicesLength(normalizedChoices.length, this.choices);
        for (const { name, name_localizations, value } of normalizedChoices) {
          if (this.type === ApplicationCommandOptionType.String) {
            stringPredicate.parse(value);
          } else {
            numberPredicate.parse(value);
          }
          this.choices.push({ name, name_localizations, value });
        }
        return this;
      }
      /**
       * Sets multiple choices for this option.
       *
       * @param choices - The choices to set
       */
      setChoices(...choices2) {
        const normalizedChoices = normalizeArray(choices2);
        if (normalizedChoices.length > 0 && "autocomplete" in this && this.autocomplete) {
          throw new RangeError("Autocomplete and choices are mutually exclusive to each other.");
        }
        choicesPredicate.parse(normalizedChoices);
        Reflect.set(this, "choices", []);
        this.addChoices(normalizedChoices);
        return this;
      }
    };
    numberValidator = s3.number().int();
    SlashCommandIntegerOption = class extends ApplicationCommandOptionBase {
      static {
        __name(this, "SlashCommandIntegerOption");
      }
      /**
       * The type of this option.
       */
      type = ApplicationCommandOptionType.Integer;
      /**
       * {@inheritDoc ApplicationCommandNumericOptionMinMaxValueMixin.setMaxValue}
       */
      setMaxValue(max) {
        numberValidator.parse(max);
        Reflect.set(this, "max_value", max);
        return this;
      }
      /**
       * {@inheritDoc ApplicationCommandNumericOptionMinMaxValueMixin.setMinValue}
       */
      setMinValue(min) {
        numberValidator.parse(min);
        Reflect.set(this, "min_value", min);
        return this;
      }
      /**
       * {@inheritDoc ApplicationCommandOptionBase.toJSON}
       */
      toJSON() {
        this.runRequiredValidations();
        if (this.autocomplete && Array.isArray(this.choices) && this.choices.length > 0) {
          throw new RangeError("Autocomplete and choices are mutually exclusive to each other.");
        }
        return { ...this };
      }
    };
    __name5(SlashCommandIntegerOption, "SlashCommandIntegerOption");
    SlashCommandIntegerOption = __decorateClass([
      mix(
        ApplicationCommandNumericOptionMinMaxValueMixin,
        ApplicationCommandOptionWithAutocompleteMixin,
        ApplicationCommandOptionWithChoicesMixin
      )
    ], SlashCommandIntegerOption);
    SlashCommandMentionableOption = class extends ApplicationCommandOptionBase {
      static {
        __name(this, "SlashCommandMentionableOption");
      }
      static {
        __name5(this, "SlashCommandMentionableOption");
      }
      /**
       * The type of this option.
       */
      type = ApplicationCommandOptionType.Mentionable;
      /**
       * {@inheritDoc ApplicationCommandOptionBase.toJSON}
       */
      toJSON() {
        this.runRequiredValidations();
        return { ...this };
      }
    };
    numberValidator2 = s3.number();
    SlashCommandNumberOption = class extends ApplicationCommandOptionBase {
      static {
        __name(this, "SlashCommandNumberOption");
      }
      /**
       * The type of this option.
       */
      type = ApplicationCommandOptionType.Number;
      /**
       * {@inheritDoc ApplicationCommandNumericOptionMinMaxValueMixin.setMaxValue}
       */
      setMaxValue(max) {
        numberValidator2.parse(max);
        Reflect.set(this, "max_value", max);
        return this;
      }
      /**
       * {@inheritDoc ApplicationCommandNumericOptionMinMaxValueMixin.setMinValue}
       */
      setMinValue(min) {
        numberValidator2.parse(min);
        Reflect.set(this, "min_value", min);
        return this;
      }
      /**
       * {@inheritDoc ApplicationCommandOptionBase.toJSON}
       */
      toJSON() {
        this.runRequiredValidations();
        if (this.autocomplete && Array.isArray(this.choices) && this.choices.length > 0) {
          throw new RangeError("Autocomplete and choices are mutually exclusive to each other.");
        }
        return { ...this };
      }
    };
    __name5(SlashCommandNumberOption, "SlashCommandNumberOption");
    SlashCommandNumberOption = __decorateClass([
      mix(
        ApplicationCommandNumericOptionMinMaxValueMixin,
        ApplicationCommandOptionWithAutocompleteMixin,
        ApplicationCommandOptionWithChoicesMixin
      )
    ], SlashCommandNumberOption);
    SlashCommandRoleOption = class extends ApplicationCommandOptionBase {
      static {
        __name(this, "SlashCommandRoleOption");
      }
      static {
        __name5(this, "SlashCommandRoleOption");
      }
      /**
       * The type of this option.
       */
      type = ApplicationCommandOptionType.Role;
      /**
       * {@inheritDoc ApplicationCommandOptionBase.toJSON}
       */
      toJSON() {
        this.runRequiredValidations();
        return { ...this };
      }
    };
    minLengthValidator2 = s3.number().greaterThanOrEqual(0).lessThanOrEqual(6e3);
    maxLengthValidator2 = s3.number().greaterThanOrEqual(1).lessThanOrEqual(6e3);
    SlashCommandStringOption = class extends ApplicationCommandOptionBase {
      static {
        __name(this, "SlashCommandStringOption");
      }
      /**
       * The type of this option.
       */
      type = ApplicationCommandOptionType.String;
      /**
       * The maximum length of this option.
       */
      max_length;
      /**
       * The minimum length of this option.
       */
      min_length;
      /**
       * Sets the maximum length of this string option.
       *
       * @param max - The maximum length this option can be
       */
      setMaxLength(max) {
        maxLengthValidator2.parse(max);
        Reflect.set(this, "max_length", max);
        return this;
      }
      /**
       * Sets the minimum length of this string option.
       *
       * @param min - The minimum length this option can be
       */
      setMinLength(min) {
        minLengthValidator2.parse(min);
        Reflect.set(this, "min_length", min);
        return this;
      }
      /**
       * {@inheritDoc ApplicationCommandOptionBase.toJSON}
       */
      toJSON() {
        this.runRequiredValidations();
        if (this.autocomplete && Array.isArray(this.choices) && this.choices.length > 0) {
          throw new RangeError("Autocomplete and choices are mutually exclusive to each other.");
        }
        return { ...this };
      }
    };
    __name5(SlashCommandStringOption, "SlashCommandStringOption");
    SlashCommandStringOption = __decorateClass([
      mix(ApplicationCommandOptionWithAutocompleteMixin, ApplicationCommandOptionWithChoicesMixin)
    ], SlashCommandStringOption);
    SlashCommandUserOption = class extends ApplicationCommandOptionBase {
      static {
        __name(this, "SlashCommandUserOption");
      }
      static {
        __name5(this, "SlashCommandUserOption");
      }
      /**
       * The type of this option.
       */
      type = ApplicationCommandOptionType.User;
      /**
       * {@inheritDoc ApplicationCommandOptionBase.toJSON}
       */
      toJSON() {
        this.runRequiredValidations();
        return { ...this };
      }
    };
    SharedSlashCommandOptions = class {
      static {
        __name(this, "SharedSlashCommandOptions");
      }
      static {
        __name5(this, "SharedSlashCommandOptions");
      }
      options;
      /**
       * Adds a boolean option.
       *
       * @param input - A function that returns an option builder or an already built builder
       */
      addBooleanOption(input) {
        return this._sharedAddOptionMethod(input, SlashCommandBooleanOption);
      }
      /**
       * Adds a user option.
       *
       * @param input - A function that returns an option builder or an already built builder
       */
      addUserOption(input) {
        return this._sharedAddOptionMethod(input, SlashCommandUserOption);
      }
      /**
       * Adds a channel option.
       *
       * @param input - A function that returns an option builder or an already built builder
       */
      addChannelOption(input) {
        return this._sharedAddOptionMethod(input, SlashCommandChannelOption);
      }
      /**
       * Adds a role option.
       *
       * @param input - A function that returns an option builder or an already built builder
       */
      addRoleOption(input) {
        return this._sharedAddOptionMethod(input, SlashCommandRoleOption);
      }
      /**
       * Adds an attachment option.
       *
       * @param input - A function that returns an option builder or an already built builder
       */
      addAttachmentOption(input) {
        return this._sharedAddOptionMethod(input, SlashCommandAttachmentOption);
      }
      /**
       * Adds a mentionable option.
       *
       * @param input - A function that returns an option builder or an already built builder
       */
      addMentionableOption(input) {
        return this._sharedAddOptionMethod(input, SlashCommandMentionableOption);
      }
      /**
       * Adds a string option.
       *
       * @param input - A function that returns an option builder or an already built builder
       */
      addStringOption(input) {
        return this._sharedAddOptionMethod(input, SlashCommandStringOption);
      }
      /**
       * Adds an integer option.
       *
       * @param input - A function that returns an option builder or an already built builder
       */
      addIntegerOption(input) {
        return this._sharedAddOptionMethod(input, SlashCommandIntegerOption);
      }
      /**
       * Adds a number option.
       *
       * @param input - A function that returns an option builder or an already built builder
       */
      addNumberOption(input) {
        return this._sharedAddOptionMethod(input, SlashCommandNumberOption);
      }
      /**
       * Where the actual adding magic happens. ✨
       *
       * @param input - The input. What else?
       * @param Instance - The instance of whatever is being added
       * @internal
       */
      _sharedAddOptionMethod(input, Instance) {
        const { options } = this;
        validateMaxOptionsLength(options);
        const result = typeof input === "function" ? input(new Instance()) : input;
        assertReturnOfBuilder2(result, Instance);
        options.push(result);
        return this;
      }
    };
    SlashCommandSubcommandGroupBuilder = class {
      static {
        __name(this, "SlashCommandSubcommandGroupBuilder");
      }
      /**
       * The name of this subcommand group.
       */
      name = void 0;
      /**
       * The description of this subcommand group.
       */
      description = void 0;
      /**
       * The subcommands within this subcommand group.
       */
      options = [];
      /**
       * Adds a new subcommand to this group.
       *
       * @param input - A function that returns a subcommand builder or an already built builder
       */
      addSubcommand(input) {
        const { options } = this;
        validateMaxOptionsLength(options);
        const result = typeof input === "function" ? input(new SlashCommandSubcommandBuilder()) : input;
        assertReturnOfBuilder2(result, SlashCommandSubcommandBuilder);
        options.push(result);
        return this;
      }
      /**
       * Serializes this builder to API-compatible JSON data.
       *
       * @remarks
       * This method runs validations on the data before serializing it.
       * As such, it may throw an error if the data is invalid.
       */
      toJSON() {
        validateRequiredParameters3(this.name, this.description, this.options);
        return {
          type: ApplicationCommandOptionType.SubcommandGroup,
          name: this.name,
          name_localizations: this.name_localizations,
          description: this.description,
          description_localizations: this.description_localizations,
          options: this.options.map((option) => option.toJSON())
        };
      }
    };
    __name5(SlashCommandSubcommandGroupBuilder, "SlashCommandSubcommandGroupBuilder");
    SlashCommandSubcommandGroupBuilder = __decorateClass([
      mix(SharedNameAndDescription)
    ], SlashCommandSubcommandGroupBuilder);
    SlashCommandSubcommandBuilder = class {
      static {
        __name(this, "SlashCommandSubcommandBuilder");
      }
      /**
       * The name of this subcommand.
       */
      name = void 0;
      /**
       * The description of this subcommand.
       */
      description = void 0;
      /**
       * The options within this subcommand.
       */
      options = [];
      /**
       * Serializes this builder to API-compatible JSON data.
       *
       * @remarks
       * This method runs validations on the data before serializing it.
       * As such, it may throw an error if the data is invalid.
       */
      toJSON() {
        validateRequiredParameters3(this.name, this.description, this.options);
        return {
          type: ApplicationCommandOptionType.Subcommand,
          name: this.name,
          name_localizations: this.name_localizations,
          description: this.description,
          description_localizations: this.description_localizations,
          options: this.options.map((option) => option.toJSON())
        };
      }
    };
    __name5(SlashCommandSubcommandBuilder, "SlashCommandSubcommandBuilder");
    SlashCommandSubcommandBuilder = __decorateClass([
      mix(SharedNameAndDescription, SharedSlashCommandOptions)
    ], SlashCommandSubcommandBuilder);
    SharedSlashCommandSubcommands = class {
      static {
        __name(this, "SharedSlashCommandSubcommands");
      }
      static {
        __name5(this, "SharedSlashCommandSubcommands");
      }
      options = [];
      /**
       * Adds a new subcommand group to this command.
       *
       * @param input - A function that returns a subcommand group builder or an already built builder
       */
      addSubcommandGroup(input) {
        const { options } = this;
        validateMaxOptionsLength(options);
        const result = typeof input === "function" ? input(new SlashCommandSubcommandGroupBuilder()) : input;
        assertReturnOfBuilder2(result, SlashCommandSubcommandGroupBuilder);
        options.push(result);
        return this;
      }
      /**
       * Adds a new subcommand to this command.
       *
       * @param input - A function that returns a subcommand builder or an already built builder
       */
      addSubcommand(input) {
        const { options } = this;
        validateMaxOptionsLength(options);
        const result = typeof input === "function" ? input(new SlashCommandSubcommandBuilder()) : input;
        assertReturnOfBuilder2(result, SlashCommandSubcommandBuilder);
        options.push(result);
        return this;
      }
    };
    SlashCommandBuilder = class {
      static {
        __name(this, "SlashCommandBuilder");
      }
      /**
       * The name of this command.
       */
      name = void 0;
      /**
       * The name localizations of this command.
       */
      name_localizations;
      /**
       * The description of this command.
       */
      description = void 0;
      /**
       * The description localizations of this command.
       */
      description_localizations;
      /**
       * The options of this command.
       */
      options = [];
      /**
       * The contexts for this command.
       */
      contexts;
      /**
       * Whether this command is enabled by default when the application is added to a guild.
       *
       * @deprecated Use {@link SharedSlashCommand.setDefaultMemberPermissions} or {@link SharedSlashCommand.setDMPermission} instead.
       */
      default_permission = void 0;
      /**
       * The set of permissions represented as a bit set for the command.
       */
      default_member_permissions = void 0;
      /**
       * Indicates whether the command is available in direct messages with the application.
       *
       * @remarks
       * By default, commands are visible. This property is only for global commands.
       * @deprecated
       * Use {@link SlashCommandBuilder.contexts} instead.
       */
      dm_permission = void 0;
      /**
       * The integration types for this command.
       */
      integration_types;
      /**
       * Whether this command is NSFW.
       */
      nsfw = void 0;
    };
    __name5(SlashCommandBuilder, "SlashCommandBuilder");
    SlashCommandBuilder = __decorateClass([
      mix(SharedSlashCommandOptions, SharedNameAndDescription, SharedSlashCommandSubcommands, SharedSlashCommand)
    ], SlashCommandBuilder);
    Assertions_exports11 = {};
    __export2(Assertions_exports11, {
      contextsPredicate: /* @__PURE__ */ __name(() => contextsPredicate2, "contextsPredicate"),
      integrationTypesPredicate: /* @__PURE__ */ __name(() => integrationTypesPredicate2, "integrationTypesPredicate"),
      validateDMPermission: /* @__PURE__ */ __name(() => validateDMPermission2, "validateDMPermission"),
      validateDefaultMemberPermissions: /* @__PURE__ */ __name(() => validateDefaultMemberPermissions2, "validateDefaultMemberPermissions"),
      validateDefaultPermission: /* @__PURE__ */ __name(() => validateDefaultPermission2, "validateDefaultPermission"),
      validateName: /* @__PURE__ */ __name(() => validateName2, "validateName"),
      validateRequiredParameters: /* @__PURE__ */ __name(() => validateRequiredParameters4, "validateRequiredParameters"),
      validateType: /* @__PURE__ */ __name(() => validateType, "validateType")
    });
    namePredicate2 = s3.string().lengthGreaterThanOrEqual(1).lengthLessThanOrEqual(32).regex(/\S/).setValidationEnabled(isValidationEnabled);
    typePredicate = s3.union([s3.literal(ApplicationCommandType.User), s3.literal(ApplicationCommandType.Message)]).setValidationEnabled(isValidationEnabled);
    booleanPredicate3 = s3.boolean();
    __name(validateDefaultPermission2, "validateDefaultPermission2");
    __name5(validateDefaultPermission2, "validateDefaultPermission");
    __name(validateName2, "validateName2");
    __name5(validateName2, "validateName");
    __name(validateType, "validateType");
    __name5(validateType, "validateType");
    __name(validateRequiredParameters4, "validateRequiredParameters4");
    __name5(validateRequiredParameters4, "validateRequiredParameters");
    dmPermissionPredicate2 = s3.boolean().nullish();
    __name(validateDMPermission2, "validateDMPermission2");
    __name5(validateDMPermission2, "validateDMPermission");
    memberPermissionPredicate2 = s3.union([
      s3.bigint().transform((value) => value.toString()),
      s3.number().safeInt().transform((value) => value.toString()),
      s3.string().regex(/^\d+$/)
    ]).nullish();
    __name(validateDefaultMemberPermissions2, "validateDefaultMemberPermissions2");
    __name5(validateDefaultMemberPermissions2, "validateDefaultMemberPermissions");
    contextsPredicate2 = s3.array(
      s3.nativeEnum(InteractionContextType).setValidationEnabled(isValidationEnabled)
    );
    integrationTypesPredicate2 = s3.array(
      s3.nativeEnum(ApplicationIntegrationType).setValidationEnabled(isValidationEnabled)
    );
    ContextMenuCommandBuilder = class {
      static {
        __name(this, "ContextMenuCommandBuilder");
      }
      static {
        __name5(this, "ContextMenuCommandBuilder");
      }
      /**
       * The name of this command.
       */
      name = void 0;
      /**
       * The name localizations of this command.
       */
      name_localizations;
      /**
       * The type of this command.
       */
      type = void 0;
      /**
       * The contexts for this command.
       */
      contexts;
      /**
       * Whether this command is enabled by default when the application is added to a guild.
       *
       * @deprecated Use {@link ContextMenuCommandBuilder.setDefaultMemberPermissions} or {@link ContextMenuCommandBuilder.setDMPermission} instead.
       */
      default_permission = void 0;
      /**
       * The set of permissions represented as a bit set for the command.
       */
      default_member_permissions = void 0;
      /**
       * Indicates whether the command is available in direct messages with the application.
       *
       * @remarks
       * By default, commands are visible. This property is only for global commands.
       * @deprecated
       * Use {@link ContextMenuCommandBuilder.contexts} instead.
       */
      dm_permission = void 0;
      /**
       * The integration types for this command.
       */
      integration_types;
      /**
       * Sets the contexts of this command.
       *
       * @param contexts - The contexts
       */
      setContexts(...contexts) {
        Reflect.set(this, "contexts", contextsPredicate2.parse(normalizeArray(contexts)));
        return this;
      }
      /**
       * Sets integration types of this command.
       *
       * @param integrationTypes - The integration types
       */
      setIntegrationTypes(...integrationTypes) {
        Reflect.set(this, "integration_types", integrationTypesPredicate2.parse(normalizeArray(integrationTypes)));
        return this;
      }
      /**
       * Sets the name of this command.
       *
       * @param name - The name to use
       */
      setName(name) {
        validateName2(name);
        Reflect.set(this, "name", name);
        return this;
      }
      /**
       * Sets the type of this command.
       *
       * @param type - The type to use
       */
      setType(type) {
        validateType(type);
        Reflect.set(this, "type", type);
        return this;
      }
      /**
       * Sets whether the command is enabled by default when the application is added to a guild.
       *
       * @remarks
       * If set to `false`, you will have to later `PUT` the permissions for this command.
       * @param value - Whether to enable this command by default
       * @see {@link https://discord.com/developers/docs/interactions/application-commands#permissions}
       * @deprecated Use {@link ContextMenuCommandBuilder.setDefaultMemberPermissions} or {@link ContextMenuCommandBuilder.setDMPermission} instead.
       */
      setDefaultPermission(value) {
        validateDefaultPermission2(value);
        Reflect.set(this, "default_permission", value);
        return this;
      }
      /**
       * Sets the default permissions a member should have in order to run this command.
       *
       * @remarks
       * You can set this to `'0'` to disable the command by default.
       * @param permissions - The permissions bit field to set
       * @see {@link https://discord.com/developers/docs/interactions/application-commands#permissions}
       */
      setDefaultMemberPermissions(permissions) {
        const permissionValue = validateDefaultMemberPermissions2(permissions);
        Reflect.set(this, "default_member_permissions", permissionValue);
        return this;
      }
      /**
       * Sets if the command is available in direct messages with the application.
       *
       * @remarks
       * By default, commands are visible. This method is only for global commands.
       * @param enabled - Whether the command should be enabled in direct messages
       * @see {@link https://discord.com/developers/docs/interactions/application-commands#permissions}
       * @deprecated Use {@link ContextMenuCommandBuilder.setContexts} instead.
       */
      setDMPermission(enabled) {
        validateDMPermission2(enabled);
        Reflect.set(this, "dm_permission", enabled);
        return this;
      }
      /**
       * Sets a name localization for this command.
       *
       * @param locale - The locale to set
       * @param localizedName - The localized name for the given `locale`
       */
      setNameLocalization(locale, localizedName) {
        if (!this.name_localizations) {
          Reflect.set(this, "name_localizations", {});
        }
        const parsedLocale = validateLocale(locale);
        if (localizedName === null) {
          this.name_localizations[parsedLocale] = null;
          return this;
        }
        validateName2(localizedName);
        this.name_localizations[parsedLocale] = localizedName;
        return this;
      }
      /**
       * Sets the name localizations for this command.
       *
       * @param localizedNames - The object of localized names to set
       */
      setNameLocalizations(localizedNames) {
        if (localizedNames === null) {
          Reflect.set(this, "name_localizations", null);
          return this;
        }
        Reflect.set(this, "name_localizations", {});
        for (const args of Object.entries(localizedNames))
          this.setNameLocalization(...args);
        return this;
      }
      /**
       * Serializes this builder to API-compatible JSON data.
       *
       * @remarks
       * This method runs validations on the data before serializing it.
       * As such, it may throw an error if the data is invalid.
       */
      toJSON() {
        validateRequiredParameters4(this.name, this.type);
        validateLocalizationMap(this.name_localizations);
        return { ...this };
      }
    };
    __name(embedLength, "embedLength");
    __name5(embedLength, "embedLength");
  }
});

// src/worker/utility/8ball/answers.ts
var answers;
var init_answers = __esm({
  "src/worker/utility/8ball/answers.ts"() {
    "use strict";
    answers = [
      // Very positive
      { text: "It is certain", weight: 10 },
      { text: "It is decidedly so", weight: 10 },
      { text: "Without a doubt", weight: 10 },
      { text: "Yes definitely", weight: 9 },
      { text: "You may rely on it", weight: 9 },
      { text: "As I see it, yes", weight: 9 },
      { text: "Most likely", weight: 8 },
      { text: "Outlook good", weight: 8 },
      { text: "Signs point to yes", weight: 8 },
      { text: "Absolutely", weight: 8 },
      { text: "It is inevitable", weight: 7 },
      { text: "Positive", weight: 7 },
      { text: "The odds are in your favor", weight: 7 },
      { text: "Highly probable", weight: 7 },
      { text: "Yes, indeed", weight: 6 },
      { text: "Almost certainly", weight: 6 },
      { text: "It appears so", weight: 6 },
      { text: "Yes", weight: 6 },
      // Neutral
      { text: "Ask again later", weight: 5 },
      { text: "Better not tell you now", weight: 5 },
      { text: "Cannot predict now", weight: 5 },
      { text: "Concentrate and ask again", weight: 5 },
      { text: "The stars are clouded", weight: 5 },
      { text: "Unclear for now", weight: 5 },
      { text: "Wait and see", weight: 5 },
      // Negative
      { text: "Don't count on it", weight: 4 },
      { text: "My reply is no", weight: 4 },
      { text: "My sources say no", weight: 4 },
      { text: "Outlook not so good", weight: 4 },
      { text: "Very doubtful", weight: 4 },
      { text: "Computer says no", weight: 3 },
      { text: "Nope", weight: 3 },
      { text: "Highly unlikely", weight: 3 },
      { text: "Prospects look grim", weight: 3 },
      { text: "Definitely not", weight: 3 },
      { text: "Not in a million years", weight: 2 },
      { text: "Negative", weight: 2 },
      { text: "Out of the question", weight: 2 },
      { text: "The answer is no", weight: 2 },
      { text: "Dream on", weight: 1 }
    ];
  }
});

// src/worker/utility/8ball/index.ts
var getResp;
var init_ball = __esm({
  "src/worker/utility/8ball/index.ts"() {
    "use strict";
    init_answers();
    getResp = /* @__PURE__ */ __name((question) => {
      const normalized = question.toLowerCase().trim();
      const positiveWords = [
        "will",
        "can",
        "good",
        "success",
        "win",
        "work",
        "love",
        "happy",
        "pass",
        "yes",
        "best",
        "better",
        "help",
        "lucky"
      ];
      const negativeWords = [
        "fail",
        "bad",
        "lose",
        "hate",
        "break",
        "wrong",
        "awful",
        "terrible",
        "no",
        "worst",
        "worse",
        "dead",
        "ruin",
        "failed"
      ];
      const positive = positiveWords.reduce(
        (count, word) => count + (normalized.includes(word) ? 1 : 0),
        0
      );
      const negative = negativeWords.reduce(
        (count, word) => count + (normalized.includes(word) ? 1 : 0),
        0
      );
      const bias = positive - negative;
      let hash2 = 0;
      for (let i3 = 0; i3 < normalized.length; i3++) {
        hash2 = (hash2 << 5) - hash2 + normalized.charCodeAt(i3);
        hash2 |= 0;
      }
      const random = Math.abs(hash2) / 2147483647;
      const weightedAnswers = answers.map((answer) => {
        let weight = answer.weight;
        if (bias > 0 && answer.weight > 5) {
          weight *= 1 + Math.min(bias, 5) * 0.1;
        }
        if (bias < 0 && answer.weight < 5) {
          weight *= 1 + Math.min(Math.abs(bias), 5) * 0.1;
        }
        return {
          ...answer,
          weight
        };
      });
      const totalWeight = weightedAnswers.reduce(
        (total, answer) => total + answer.weight,
        0
      );
      let value = random * totalWeight;
      for (const answer of weightedAnswers) {
        value -= answer.weight;
        if (value < 0) {
          return answer.text;
        }
      }
      return "You have 7 days left to live.";
    }, "getResp");
  }
});

// src/worker/utility/options.ts
function isChatInputData(data) {
  return data.type === ApplicationCommandType.ChatInput;
}
var WorkerCommandOptions;
var init_options = __esm({
  "src/worker/utility/options.ts"() {
    "use strict";
    init_v10();
    __name(isChatInputData, "isChatInputData");
    WorkerCommandOptions = class {
      static {
        __name(this, "WorkerCommandOptions");
      }
      options;
      resolved;
      subcommandGroupName = null;
      subcommandName = null;
      constructor(interaction) {
        if (!isChatInputData(interaction.data)) {
          this.options = [];
          this.resolved = void 0;
          return;
        }
        this.resolved = interaction.data.resolved;
        const rawOptions = interaction.data.options ?? [];
        const first = rawOptions[0];
        if (first?.type === ApplicationCommandOptionType.SubcommandGroup) {
          const group = first;
          this.subcommandGroupName = group.name;
          const sub = group.options?.[0];
          if (sub) {
            this.subcommandName = sub.name;
            this.options = sub.options ?? [];
          } else {
            this.options = [];
          }
        } else if (first?.type === ApplicationCommandOptionType.Subcommand) {
          const sub = first;
          this.subcommandName = sub.name;
          this.options = sub.options ?? [];
        } else {
          this.options = rawOptions;
        }
      }
      getSubcommandGroup(required) {
        if (!this.subcommandGroupName && required) {
          throw new Error("Missing required subcommand group");
        }
        return this.subcommandGroupName;
      }
      getSubcommand(required) {
        if (!this.subcommandName && required) {
          throw new Error("Missing required subcommand");
        }
        return this.subcommandName;
      }
      findOption(name, type) {
        return this.options.find(
          (opt) => opt.name === name && opt.type === type
        );
      }
      resolveOrThrow(value, name, required) {
        if (value === null || value === void 0) {
          if (required) {
            throw new Error(`Missing required option: ${name}`);
          }
          return null;
        }
        return value;
      }
      getString(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.String);
        const value = typeof opt?.value === "string" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
      }
      getInteger(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.Integer);
        const value = typeof opt?.value === "number" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
      }
      getNumber(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.Number);
        const value = typeof opt?.value === "number" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
      }
      getBoolean(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.Boolean);
        const value = typeof opt?.value === "boolean" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
      }
      getChannel(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.Channel);
        const value = typeof opt?.value === "string" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
      }
      getResolvedChannel(name) {
        const channelId = this.getChannel(name, false);
        if (!channelId || !this.resolved?.channels) return null;
        return this.resolved.channels[channelId] ?? null;
      }
      getUser(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.User);
        const user = opt ? this.resolved?.users?.[opt.value] ?? null : null;
        return this.resolveOrThrow(user, name, required);
      }
      getMember(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.User);
        if (!opt) return this.resolveOrThrow(null, name, required);
        const member = this.resolved?.members?.[opt.value];
        if (!member) return this.resolveOrThrow(null, name, required);
        const user = this.resolved?.users?.[opt.value];
        return this.resolveOrThrow(
          user ? { ...member, user } : member,
          name,
          required
        );
      }
      getRole(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.Role);
        const role = opt ? this.resolved?.roles?.[opt.value] ?? null : null;
        return this.resolveOrThrow(role, name, required);
      }
      getAttachment(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.Attachment);
        const attachment = opt ? this.resolved?.attachments?.[opt.value] ?? null : null;
        return this.resolveOrThrow(attachment, name, required);
      }
      getMentionable(name, required) {
        const opt = this.findOption(name, ApplicationCommandOptionType.Mentionable);
        if (!opt) return this.resolveOrThrow(null, name, required);
        const id = opt.value;
        const member = this.resolved?.members?.[id];
        const user = this.resolved?.users?.[id];
        const role = this.resolved?.roles?.[id];
        if (member) {
          return user ? { ...member, user } : member;
        }
        if (user) return user;
        if (role) return role;
        return this.resolveOrThrow(null, name, required);
      }
    };
  }
});

// src/worker/commands/fun/8ball.ts
var ball_exports = {};
__export(ball_exports, {
  addSubcommand: () => addSubcommand,
  execute: () => execute
});
var addSubcommand, execute;
var init_ball2 = __esm({
  "src/worker/commands/fun/8ball.ts"() {
    "use strict";
    init_dist3();
    init_v10();
    init_ball();
    init_options();
    addSubcommand = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("8ball").setDescription("Shake the magic 8ball").addStringOption(
          (option) => option.setName("question").setDescription("Ask the magic 8-ball a question").setRequired(true)
        )
      );
    }, "addSubcommand");
    execute = /* @__PURE__ */ __name(async (interaction) => {
      const options = new WorkerCommandOptions(interaction);
      const question = options.getString("question", true);
      const response = getResp(question);
      const embed5 = new EmbedBuilder().setAuthor({
        name: "The results are in \u{1F440}"
      }).setDescription(`\u{1F3B1} **${question}**

\u{1F52E} **${response}**`).setTimestamp();
      return Response.json({
        type: InteractionResponseType.ChannelMessageWithSource,
        data: {
          embeds: [embed5.toJSON()]
        }
      });
    }, "execute");
  }
});

// src/worker/commands/fun/choose.ts
var choose_exports = {};
__export(choose_exports, {
  addSubcommand: () => addSubcommand2,
  execute: () => execute2
});
var MAX_OPTIONS, invalidEmbed, addSubcommand2, execute2;
var init_choose = __esm({
  "src/worker/commands/fun/choose.ts"() {
    "use strict";
    init_dist3();
    init_v10();
    init_options();
    MAX_OPTIONS = 25;
    invalidEmbed = new EmbedBuilder().setDescription(
      [
        "-# I need at least 2 options, separated by commas.",
        `-# Maximum: ${MAX_OPTIONS} options.`
      ].join("\n")
    ).setColor(8388608);
    addSubcommand2 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("choose").setDescription("Pick one option from a list.").addStringOption(
          (option) => option.setName("options").setDescription(
            "Options separated by commas, for example: pizza, tacos, sushi"
          ).setMaxLength(500).setRequired(true)
        )
      );
    }, "addSubcommand");
    execute2 = /* @__PURE__ */ __name(async (interaction) => {
      const workerOptions = new WorkerCommandOptions(interaction);
      const rawOptions = workerOptions.getString("options", true);
      const options = rawOptions.split(",").map((option) => option.trim()).filter(Boolean);
      if (options.length < 2 || options.length > MAX_OPTIONS) {
        return Response.json({
          type: InteractionResponseType.ChannelMessageWithSource,
          data: {
            embeds: [invalidEmbed.toJSON()],
            flags: MessageFlags.Ephemeral
          }
        });
      }
      const choice = options[Math.floor(Math.random() * options.length)];
      const embed5 = new EmbedBuilder().setAuthor({ name: "I choose..." }).setDescription(
        [`\u{1F914} **${choice}**`, "", "", `-# From: ${options.join(", ")}`].join("\n")
      ).setTimestamp();
      return Response.json({
        type: InteractionResponseType.ChannelMessageWithSource,
        data: {
          embeds: [embed5.toJSON()]
        }
      });
    }, "execute");
  }
});

// src/worker/utility/respond.ts
var ERROR_COLOR, reply, embedReply, errorEmbed, somethingWentWrong, guildOnly, getInvoker, sleep2, editOriginal, deferred;
var init_respond = __esm({
  "src/worker/utility/respond.ts"() {
    "use strict";
    init_dist3();
    init_v10();
    ERROR_COLOR = 8388608;
    reply = /* @__PURE__ */ __name((body, ephemeral = false) => Response.json({
      type: InteractionResponseType.ChannelMessageWithSource,
      data: { ...body, flags: ephemeral ? MessageFlags.Ephemeral : void 0 }
    }), "reply");
    embedReply = /* @__PURE__ */ __name((embed5, ephemeral = false) => reply({ embeds: [embed5.toJSON()] }, ephemeral), "embedReply");
    errorEmbed = /* @__PURE__ */ __name((description) => new EmbedBuilder().setDescription(description).setColor(ERROR_COLOR), "errorEmbed");
    somethingWentWrong = /* @__PURE__ */ __name(() => errorEmbed("Something went wrong!"), "somethingWentWrong");
    guildOnly = /* @__PURE__ */ __name((interaction) => interaction.guild_id ? null : new EmbedBuilder().setDescription(
      "-# This command only works in servers."
    ), "guildOnly");
    getInvoker = /* @__PURE__ */ __name((interaction) => {
      const user = interaction.member?.user ?? interaction.user;
      if (!user) throw new Error("Interaction has no user");
      return user;
    }, "getInvoker");
    sleep2 = /* @__PURE__ */ __name((ms) => new Promise((resolve) => setTimeout(resolve, ms)), "sleep");
    editOriginal = /* @__PURE__ */ __name(async (interaction, body) => {
      const url = `https://discord.com/api/v10/webhooks/${interaction.application_id}/${interaction.token}/messages/@original`;
      for (let attempt = 0; attempt < 4; attempt++) {
        const res = await fetch(url, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });
        if (res.status !== 404) {
          if (!res.ok)
            console.error(
              "Editing the reply failed:",
              res.status,
              await res.text()
            );
          return;
        }
        await sleep2(250 * (attempt + 1));
      }
    }, "editOriginal");
    deferred = /* @__PURE__ */ __name((interaction, { waitUntil }, work, ephemeral = false) => {
      waitUntil(
        work().catch((error) => {
          console.error("Deferred command failed:", error);
          return { embeds: [somethingWentWrong().toJSON()] };
        }).then((body) => editOriginal(interaction, body))
      );
      return Response.json({
        type: InteractionResponseType.DeferredChannelMessageWithSource,
        data: ephemeral ? { flags: MessageFlags.Ephemeral } : void 0
      });
    }, "deferred");
  }
});

// src/worker/commands/fun/coinflip.ts
var coinflip_exports = {};
__export(coinflip_exports, {
  addSubcommand: () => addSubcommand3,
  execute: () => execute3
});
var addSubcommand3, execute3;
var init_coinflip = __esm({
  "src/worker/commands/fun/coinflip.ts"() {
    "use strict";
    init_dist3();
    init_respond();
    addSubcommand3 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("coinflip").setDescription("Flip a coin.")
      );
    }, "addSubcommand");
    execute3 = /* @__PURE__ */ __name(async (_interaction) => {
      const embed5 = new EmbedBuilder().setDescription(
        `\u{1FA99} **${Math.round(Math.random()) ? "It's heads" : "It's tails"}**`
      ).setColor(16776960);
      return embedReply(embed5);
    }, "execute");
  }
});

// src/worker/commands/fun/commit.ts
var commit_exports = {};
__export(commit_exports, {
  addSubcommand: () => addSubcommand4,
  execute: () => execute4
});
var API_URL, API_TIMEOUT_MS, MAX_LENGTH, LAST_RESORT, clean, fromApi, getCommitMessage, addSubcommand4, execute4;
var init_commit = __esm({
  "src/worker/commands/fun/commit.ts"() {
    "use strict";
    init_dist3();
    init_respond();
    API_URL = "https://whatthecommit.com/index.txt";
    API_TIMEOUT_MS = 5e3;
    MAX_LENGTH = 500;
    LAST_RESORT = "fix stuff";
    clean = /* @__PURE__ */ __name((text) => text.replaceAll("```", "'''").trim().slice(0, MAX_LENGTH), "clean");
    fromApi = /* @__PURE__ */ __name(async () => {
      try {
        const response = await fetch(API_URL, {
          signal: AbortSignal.timeout(API_TIMEOUT_MS)
        });
        if (!response.ok) return null;
        const message = clean(await response.text());
        return message || null;
      } catch {
        return null;
      }
    }, "fromApi");
    getCommitMessage = /* @__PURE__ */ __name(async () => {
      const api = await fromApi();
      if (api) return { message: api, source: "whatthecommit" };
      return { message: LAST_RESORT, source: "default" };
    }, "getCommitMessage");
    addSubcommand4 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("commit").setDescription("Get a random git commit message.")
      );
    }, "addSubcommand");
    execute4 = /* @__PURE__ */ __name(async (interaction, context) => deferred(interaction, context, async () => {
      const { message, source } = await getCommitMessage();
      const embed5 = new EmbedBuilder().setDescription(
        `\`\`\`
git commit -m "${message.replaceAll('"', "'")}"
\`\`\``
      ).setFooter({ text: `Source: ${source}` });
      return { embeds: [embed5.toJSON()] };
    }), "execute");
  }
});

// src/worker/commands/fun/decision.ts
var decision_exports = {};
__export(decision_exports, {
  addSubcommand: () => addSubcommand5,
  execute: () => execute5
});
var API_URL2, API_TIMEOUT_MS2, FALLBACK_MAYBE_CHANCE, COLORS, isAnswer, fallbackDecision, getDecision, addSubcommand5, execute5;
var init_decision = __esm({
  "src/worker/commands/fun/decision.ts"() {
    "use strict";
    init_dist3();
    init_options();
    init_respond();
    API_URL2 = "https://yesno.wtf/api";
    API_TIMEOUT_MS2 = 5e3;
    FALLBACK_MAYBE_CHANCE = 0.01;
    COLORS = {
      yes: 5763719,
      no: 15548997,
      maybe: 16705372
    };
    isAnswer = /* @__PURE__ */ __name((value) => value === "yes" || value === "no" || value === "maybe", "isAnswer");
    fallbackDecision = /* @__PURE__ */ __name(() => {
      const roll = Math.random();
      const answer = roll < FALLBACK_MAYBE_CHANCE ? "maybe" : roll < 0.505 ? "yes" : "no";
      return { answer, image: null, fallback: true };
    }, "fallbackDecision");
    getDecision = /* @__PURE__ */ __name(async () => {
      try {
        const response = await fetch(API_URL2, {
          signal: AbortSignal.timeout(API_TIMEOUT_MS2)
        });
        if (!response.ok) return fallbackDecision();
        const data = await response.json();
        if (!isAnswer(data.answer)) return fallbackDecision();
        const image = typeof data.image === "string" && data.image.startsWith("https://yesno.wtf/") ? data.image : null;
        return { answer: data.answer, image, fallback: false };
      } catch {
        return fallbackDecision();
      }
    }, "getDecision");
    addSubcommand5 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("decision").setDescription("Let fate decide: yes, no, or maybe.").addStringOption(
          (option) => option.setName("question").setDescription("The question you want answered.").setMaxLength(200).setRequired(false)
        )
      );
    }, "addSubcommand");
    execute5 = /* @__PURE__ */ __name(async (interaction, context) => {
      const question = new WorkerCommandOptions(interaction).getString("question", false)?.trim();
      return deferred(interaction, context, async () => {
        const decision = await getDecision();
        const embed5 = new EmbedBuilder().setTitle(decision.answer.toUpperCase()).setColor(COLORS[decision.answer]);
        if (question) embed5.setDescription(`**${question}**`);
        if (decision.image) embed5.setImage(decision.image);
        if (decision.fallback)
          embed5.setFooter({ text: "Offline mode: local answer" });
        return { embeds: [embed5.toJSON()] };
      });
    }, "execute");
  }
});

// src/worker/commands/fun/isgay.ts
var isgay_exports = {};
__export(isgay_exports, {
  addSubcommand: () => addSubcommand6,
  execute: () => execute6
});
var addSubcommand6, execute6;
var init_isgay = __esm({
  "src/worker/commands/fun/isgay.ts"() {
    "use strict";
    init_dist3();
    init_discord();
    init_options();
    init_respond();
    addSubcommand6 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("isgay").setDescription("Determine if a user is gay.").addUserOption(
          (option) => option.setName("user").setDescription("The user you wanna question").setRequired(true)
        )
      );
    }, "addSubcommand");
    execute6 = /* @__PURE__ */ __name(async (interaction) => {
      const user = new WorkerCommandOptions(interaction).getUser("user", true);
      const embed5 = new EmbedBuilder().setColor(65458);
      if (user.id === "1383584342105919559") {
        embed5.setDescription("Oh please, you don't even need to ask.").setFooter({ text: "\u{1F3F3}\uFE0F\u200D\u{1F308}\u{1F3F3}\uFE0F\u200D\u{1F308}\u{1F3F3}\uFE0F\u200D\u{1F308}" });
        return embedReply(embed5);
      }
      embed5.setDescription(
        `\u{1F3F3}\uFE0F\u200D\u{1F308} ${userMention(user.id)} is **${Math.round(Number.parseFloat(`0.${user.id}`)) ? "gay" : "not gay"}**.`
      );
      return embedReply(embed5);
    }, "execute");
  }
});

// src/worker/commands/fun/rate.ts
var rate_exports = {};
__export(rate_exports, {
  addSubcommand: () => addSubcommand7,
  execute: () => execute7
});
var hash, addSubcommand7, execute7;
var init_rate = __esm({
  "src/worker/commands/fun/rate.ts"() {
    "use strict";
    init_dist3();
    init_options();
    init_respond();
    hash = /* @__PURE__ */ __name((input) => {
      let value = 5381;
      for (const char of input) {
        value = (value << 5) + value + char.charCodeAt(0) >>> 0;
      }
      return value;
    }, "hash");
    addSubcommand7 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("rate").setDescription("Rate anything from 1 to 10.").addStringOption(
          (option) => option.setName("thing").setDescription("What should I rate?").setMaxLength(100).setRequired(true)
        )
      );
    }, "addSubcommand");
    execute7 = /* @__PURE__ */ __name(async (interaction) => {
      const thing = new WorkerCommandOptions(interaction).getString("thing", true).trim();
      const rating = hash(thing.toLowerCase()) % 10 + 1;
      const embed5 = new EmbedBuilder().setDescription(`\u2B50 I rate **${thing}** a **${rating}/10**.`).setColor(16766720);
      return embedReply(embed5);
    }, "execute");
  }
});

// src/worker/commands/fun/roll.ts
var roll_exports = {};
__export(roll_exports, {
  addSubcommand: () => addSubcommand8,
  execute: () => execute8
});
var DICE_PATTERN, invalid, addSubcommand8, execute8;
var init_roll = __esm({
  "src/worker/commands/fun/roll.ts"() {
    "use strict";
    init_dist3();
    init_options();
    init_respond();
    DICE_PATTERN = /^(\d{1,2})d(\d{1,4})([+-]\d{1,4})?$/i;
    invalid = new EmbedBuilder().setDescription(
      [
        "-# Invalid dice format.",
        "-# Use `NdM` with an optional modifier, for example `2d6` or `1d20+3`.",
        "-# Limits: 1-20 dice, 2-1000 sides."
      ].join("\n")
    ).setColor(ERROR_COLOR);
    addSubcommand8 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("roll").setDescription("Roll dice, for example 2d6 or 1d20+3.").addStringOption(
          (option) => option.setName("dice").setDescription("Dice to roll. Defaults to 1d6.").setMaxLength(12).setRequired(false)
        )
      );
    }, "addSubcommand");
    execute8 = /* @__PURE__ */ __name(async (interaction) => {
      const input = (new WorkerCommandOptions(interaction).getString("dice", false) ?? "1d6").replace(/\s/g, "").toLowerCase();
      const match = DICE_PATTERN.exec(input);
      if (!match) return embedReply(invalid, true);
      const count = Number(match[1]);
      const sides = Number(match[2]);
      const modifier = Number(match[3] ?? 0);
      if (count < 1 || count > 20 || sides < 2 || sides > 1e3)
        return embedReply(invalid, true);
      const rolls = Array.from(
        { length: count },
        () => Math.floor(Math.random() * sides) + 1
      );
      const total = rolls.reduce((a3, b2) => a3 + b2, 0) + modifier;
      const lines = [`\u{1F3B2} **${input}**`, "", `**Rolls:** ${rolls.join(", ")}`];
      if (modifier)
        lines.push(`**Modifier:** ${modifier > 0 ? "+" : ""}${modifier}`);
      lines.push(`**Total:** ${total}`);
      const embed5 = new EmbedBuilder().setDescription(lines.join("\n")).setColor(16777215);
      return embedReply(embed5);
    }, "execute");
  }
});

// src/worker/commands/fun/ship.ts
var ship_exports = {};
__export(ship_exports, {
  addSubcommand: () => addSubcommand9,
  execute: () => execute9
});
var getMessage, addSubcommand9, execute9;
var init_ship = __esm({
  "src/worker/commands/fun/ship.ts"() {
    "use strict";
    init_dist3();
    init_discord();
    init_options();
    init_respond();
    getMessage = /* @__PURE__ */ __name((percent) => {
      if (percent === 100) return "Perfect match!";
      if (percent >= 80) return "A great pair.";
      if (percent >= 60) return "There is real potential.";
      if (percent >= 40) return "It could work with some effort.";
      if (percent >= 20) return "Not very likely.";
      return "Not a match.";
    }, "getMessage");
    addSubcommand9 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("ship").setDescription("Check the compatibility of two users.").addUserOption(
          (option) => option.setName("user1").setDescription("The first user").setRequired(true)
        ).addUserOption(
          (option) => option.setName("user2").setDescription("The second user. Defaults to you.").setRequired(false)
        )
      );
    }, "addSubcommand");
    execute9 = /* @__PURE__ */ __name(async (interaction) => {
      const options = new WorkerCommandOptions(interaction);
      const first = options.getUser("user1", true);
      const second = options.getUser("user2", false) ?? getInvoker(interaction);
      const percent = first.id === second.id ? 100 : Number((BigInt(first.id) + BigInt(second.id)) % 101n);
      const filled = Math.round(percent / 10);
      const bar = `${"\u2588".repeat(filled)}${"\u2591".repeat(10 - filled)}`;
      const embed5 = new EmbedBuilder().setTitle("\u{1F49E} Compatibility").setDescription(
        [
          `${userMention(first.id)} + ${userMention(second.id)}`,
          "",
          `**${percent}%** \`${bar}\``,
          "",
          getMessage(percent)
        ].join("\n")
      ).setColor(16738740);
      return embedReply(embed5);
    }, "execute");
  }
});

// db/waveforms.json
var waveforms_default;
var init_waveforms = __esm({
  "db/waveforms.json"() {
    waveforms_default = {
      pbhq: "XFZrWGdYcGplU1BRVQLMrKe+xNGp9s28q9T20f/lyczK3L2t5Oz69+vfxpOlpLSXv3/snqexhKOTfqaduqWptnWXoaKHycWCs6+ZtM292Oe+v6ri6Nqy6cLLyb7EuufGvfTO9/rV2f7w////8v/x//Lmzaz//9Ls597jx/za/P3Y3P/77/v62fTO5a+o1r6s78mtpLG3vbO2xqm4r9G9qsispsXm0crjxbet/NnO/9/a1bnxzer+rdrl4sPqrcbd2cH7kf/MybuNyIWnwL7bv8OvdKm2vsSw5bHl6a7p1v7b8b2uv77HsKjV4u/U2Ly/0rScuKecl390V2xPX1hJOQ==",
      pblq: "X1NkTF9UYG1cTE1FRgKZnpidm7OSvqPUsrObqLWlrKeRorKfvKC1o5+jroKajpaPo360dIyHbYFziIuRmGWepnSOipyIlpuQjpSUlpepqdWhpqabq7qqw7jTptbOnqqrkrWeqL2onb+swL7K4qqgwrO4pKCxua+gtqOorLant6mvtqempKeYpcKKq7OemaemnqCjo66i3KfNlJqmnpubjZiqoqK9qp+6oLDRrrmzoMGwpaGhraaqtrKxtpa1ftGss6yXbbGMo5N+m2WVgKOeXqGbaZCRjIec1Layyaa13J2praSfzaO2xMi8wq6atKqemKCkjZCjn6l6YW5hX09CMQ==",
      rlrsk8hq: "LDMyMzI18evx9vHy9nk/R+rv4+ro7evn7OPo6PLs7uPs5unp5+ro7ePt+PT09u3w8/Du8fbv8ujq4fLi6+jp8/jmtLbs6OLq4Ovo6+3l+Onn6+Lm7N3q5/ru6Orr5/Lx7/Xx9PT07PL07vL85+T03+3o4/Pmv7Go7+nj7efm5+fu6O/s5u7r5Ozc7+rs6Onp6Ob17vX06O718/bz8+vy6O3j6tzo6e7v6Le2pvPp3ubn6uzk6+fp7efm6ern3uvu5uns5+/n+/z19fb1+Pnz9vP18+3w8OrZ8uzz7++6w7jt7uvt5urt4+rp6uzl7u3k7uXo6ujo5O3m4ekFAQAAAA==",
      rlrsk8lq: "NDY1PzY4nKuwp5+uqW5TSbqqzKilsrSor7KxqLCqrJ6YsLK1sLm7uKSzpbCprra8sKK7q621rayuq7etsbqmpMOkn7Kkta6zrMmxraiys8m+q7KgoqbTrbCmmqSrr6umyL6mrrKptbair7aesrCtrqW3pqCnmqKdnb2bn8atpKquqqKosKe8rKanor++s6mmo6unq6+wuae1o6m6r6W5oaqpu7mysbmnsKmvmK6ktqnBt7Cqr76knKuyqquxqqutpbOzoam2oLS6r6Gtr6qvs7W9wqyiq6+irLmhoqewlq+0pqOutKussa2hoLafsrzArLGsq6GerK2uqZQGAQAAAA=="
    };
  }
});

// src/worker/commands/fun/song.ts
var song_exports = {};
__export(song_exports, {
  addSubcommand: () => addSubcommand10,
  execute: () => execute10
});
var Versions, choices, invalid2, unavailable, addSubcommand10, execute10;
var init_song = __esm({
  "src/worker/commands/fun/song.ts"() {
    "use strict";
    init_dist3();
    init_v10();
    init_waveforms();
    init_options();
    init_respond();
    Versions = Object.keys(waveforms_default);
    choices = [
      { name: "Pink Blush HQ", value: "pbhq" },
      { name: "Pink Blush LQ", value: "pblq" },
      { name: "Rollerskate HQ", value: "rlrsk8hq" },
      { name: "Rollerskate LQ", value: "rlrsk8lq" }
    ];
    invalid2 = new EmbedBuilder().setDescription("-# Invalid Option");
    unavailable = new EmbedBuilder().setDescription(
      "-# This audio is unavailable. Try again later."
    );
    addSubcommand10 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("song").setDescription(
          "Get one of the wonderful song covers made by the bot creator"
        ).addStringOption(
          (option) => option.setName("version").setDescription("Which version would you like to hear?").setChoices(...choices)
        )
      );
    }, "addSubcommand");
    execute10 = /* @__PURE__ */ __name(async (interaction, { env }) => {
      const version = new WorkerCommandOptions(interaction).getString("version", false) ?? "pblq";
      if (!Versions.includes(version)) return embedReply(invalid2, true);
      const object = await env.AUDIO.get(`${version}.opus`);
      if (!object) return embedReply(unavailable, true);
      const form = new FormData();
      form.append(
        "payload_json",
        JSON.stringify({
          type: InteractionResponseType.ChannelMessageWithSource,
          data: {
            flags: MessageFlags.IsVoiceMessage,
            attachments: [
              {
                id: 0,
                filename: "voice-message.opus",
                duration_secs: 0,
                waveform: waveforms_default[version]
              }
            ]
          }
        })
      );
      form.append(
        "files[0]",
        new Blob([await object.arrayBuffer()], { type: "audio/ogg" }),
        "voice-message.opus"
      );
      return new Response(form);
    }, "execute");
  }
});

// src/worker/commands/utility/apply-style.ts
var apply_style_exports = {};
__export(apply_style_exports, {
  addSubcommand: () => addSubcommand11,
  execute: () => execute11
});
var addSubcommand11, execute11;
var init_apply_style = __esm({
  "src/worker/commands/utility/apply-style.ts"() {
    "use strict";
    init_dist3();
    init_respond();
    init_style();
    addSubcommand11 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("apply-style").setDescription("Apply the bot's custom name style")
      );
    }, "addSubcommand");
    execute11 = /* @__PURE__ */ __name(async (interaction, context) => {
      const guildCommand = guildOnly(interaction);
      if (guildCommand) return embedReply(guildCommand, true);
      const guildId = interaction.guild_id ?? "0";
      return deferred(
        interaction,
        context,
        async () => {
          const result = await applyStyle(context.env, guildId);
          const payload = result.ok ? result.styles : { status: result.status, error: result.error };
          const embed5 = new EmbedBuilder().setTitle("Something went wrong!").setDescription(
            `Send this error in the [support server](https://discord.gg/)

${btoa(JSON.stringify(payload))}`
          );
          const styles = payload;
          if (result.ok && styles?.colors && styles.effect_id && styles.font_id) {
            embed5.setTitle(null).setDescription("Done!");
          }
          return { embeds: [embed5.toJSON()] };
        },
        true
      );
    }, "execute");
  }
});

// src/worker/commands/utility/avatar.ts
var avatar_exports = {};
__export(avatar_exports, {
  addSubcommand: () => addSubcommand12,
  execute: () => execute12
});
var addSubcommand12, execute12;
var init_avatar = __esm({
  "src/worker/commands/utility/avatar.ts"() {
    "use strict";
    init_dist3();
    init_discord();
    init_options();
    init_respond();
    addSubcommand12 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("avatar").setDescription("Show a user's avatar.").addUserOption(
          (option) => option.setName("user").setDescription("The user whose avatar you want. Defaults to you.").setRequired(false)
        )
      );
    }, "addSubcommand");
    execute12 = /* @__PURE__ */ __name(async (interaction) => {
      const user = new WorkerCommandOptions(interaction).getUser("user", false) ?? getInvoker(interaction);
      const links = ["png", "jpg", "webp"].map(
        (extension) => `[${extension.toUpperCase()}](${avatarUrl(user, { extension, size: 4096 })})`
      );
      const embed5 = new EmbedBuilder().setTitle(`${user.global_name || user.username}'s Avatar`).setDescription(links.join(" \u2022 ")).setImage(avatarUrl(user, { size: 1024 }));
      return embedReply(embed5);
    }, "execute");
  }
});

// src/worker/commands/utility/botinfo.ts
var botinfo_exports = {};
__export(botinfo_exports, {
  addSubcommand: () => addSubcommand13,
  execute: () => execute13
});
var addSubcommand13, execute13;
var init_botinfo = __esm({
  "src/worker/commands/utility/botinfo.ts"() {
    "use strict";
    init_dist3();
    init_discord();
    init_respond();
    addSubcommand13 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("botinfo").setDescription("Show information about the bot.")
      );
    }, "addSubcommand");
    execute13 = /* @__PURE__ */ __name(async (interaction, context) => deferred(interaction, context, async () => {
      const [appRes, userRes] = await Promise.all([
        botFetch(context.env, "/applications/@me"),
        botFetch(context.env, "/users/@me")
      ]);
      if (!appRes.ok || !userRes.ok) throw new Error("Discord API error");
      const app = await appRes.json();
      const bot = await userRes.json();
      const embed5 = new EmbedBuilder().setTitle(bot.username).setThumbnail(avatarUrl(bot, { size: 512 })).addFields(
        {
          name: "Servers",
          value: (app.approximate_guild_count ?? 0).toLocaleString(),
          inline: true
        },
        {
          name: "User Installs",
          value: (app.approximate_user_install_count ?? 0).toLocaleString(),
          inline: true
        },
        { name: "Runtime", value: "Cloudflare Workers", inline: true }
      ).setTimestamp();
      return { embeds: [embed5.toJSON()] };
    }), "execute");
  }
});

// src/worker/commands/utility/ping.ts
var ping_exports = {};
__export(ping_exports, {
  addSubcommand: () => addSubcommand14,
  execute: () => execute14
});
var addSubcommand14, execute14;
var init_ping = __esm({
  "src/worker/commands/utility/ping.ts"() {
    "use strict";
    init_dist3();
    init_discord();
    init_respond();
    addSubcommand14 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("ping").setDescription("Check the bot's latency.")
      );
    }, "addSubcommand");
    execute14 = /* @__PURE__ */ __name(async (interaction) => {
      const latency = Math.max(0, Date.now() - snowflakeToMs(interaction.id));
      const embed5 = new EmbedBuilder().setDescription(
        ["\u{1F3D3} **Pong!**", "", `**Latency:** ${latency}ms`].join("\n")
      );
      return embedReply(embed5, true);
    }, "execute");
  }
});

// src/worker/utility/riot.ts
function decodeIdToken(idToken) {
  const payload = idToken.split(".")[1];
  if (!payload) throw new Error("Incorrect payload");
  const bytes = Uint8Array.from(
    atob(payload.replaceAll("-", "+").replaceAll("_", "/")),
    (char) => char.charCodeAt(0)
  );
  return JSON.parse(new TextDecoder().decode(bytes));
}
var RIOT_CLIENT_ID, REDIRECT_URI, scope, NONCE_TTL_SECONDS, NONCE_GRACE_SECONDS, encoder, sign, safeEqual, getAuth, getToken, NoPendingLoginError, verifyNonce, getUsername;
var init_riot = __esm({
  "src/worker/utility/riot.ts"() {
    "use strict";
    RIOT_CLIENT_ID = "riot-client";
    REDIRECT_URI = "http://localhost/redirect";
    scope = "openid account";
    NONCE_TTL_SECONDS = 120;
    NONCE_GRACE_SECONDS = 5;
    encoder = new TextEncoder();
    sign = /* @__PURE__ */ __name(async (secret, data) => {
      const key = await crypto.subtle.importKey(
        "raw",
        encoder.encode(secret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"]
      );
      const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
      return Array.from(
        new Uint8Array(signature),
        (byte) => byte.toString(16).padStart(2, "0")
      ).join("").slice(0, 32);
    }, "sign");
    safeEqual = /* @__PURE__ */ __name((a3, b2) => {
      if (a3.length !== b2.length) return false;
      let diff = 0;
      for (let i3 = 0; i3 < a3.length; i3++) diff |= a3.charCodeAt(i3) ^ b2.charCodeAt(i3);
      return diff === 0;
    }, "safeEqual");
    getAuth = /* @__PURE__ */ __name(async (secret, userId) => {
      const expires = Math.floor(Date.now() / 1e3) + NONCE_TTL_SECONDS + NONCE_GRACE_SECONDS;
      const nonce = `${expires}.${await sign(secret, `${userId}.${expires}`)}`;
      const params = new URLSearchParams({
        client_id: RIOT_CLIENT_ID,
        redirect_uri: REDIRECT_URI,
        response_type: "code",
        scope,
        nonce
      });
      return {
        url: `https://auth.riotgames.com/authorize?${params.toString()}`,
        nonce
      };
    }, "getAuth");
    getToken = /* @__PURE__ */ __name(async (code) => {
      const res = await fetch("https://auth.riotgames.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: RIOT_CLIENT_ID,
          grant_type: "authorization_code",
          code,
          redirect_uri: REDIRECT_URI
        }).toString()
      });
      if (!res.ok) throw new Error(`Token exchange failed: ${res.status}`);
      return res.json();
    }, "getToken");
    __name(decodeIdToken, "decodeIdToken");
    NoPendingLoginError = class extends Error {
      static {
        __name(this, "NoPendingLoginError");
      }
    };
    verifyNonce = /* @__PURE__ */ __name(async (idToken, secret, userId) => {
      const { nonce } = decodeIdToken(idToken);
      const [expires, signature] = String(nonce).split(".");
      if (!expires || !signature || Number(expires) < Math.floor(Date.now() / 1e3) || !safeEqual(signature, await sign(secret, `${userId}.${expires}`))) {
        throw new NoPendingLoginError(
          "No pending login found.\nRun this command again without the link option first."
        );
      }
    }, "verifyNonce");
    getUsername = /* @__PURE__ */ __name((idToken) => {
      const claims = decodeIdToken(idToken);
      if (!claims.acct) throw new Error("No account info in id_token.");
      return `${claims.acct.game_name}#${claims.acct.tag_line}`;
    }, "getUsername");
  }
});

// src/worker/commands/utility/riot-nickname.ts
var riot_nickname_exports = {};
__export(riot_nickname_exports, {
  addSubcommand: () => addSubcommand15,
  execute: () => execute15
});
var addSubcommand15, execute15;
var init_riot_nickname = __esm({
  "src/worker/commands/utility/riot-nickname.ts"() {
    "use strict";
    init_dist3();
    init_discord();
    init_options();
    init_respond();
    init_riot();
    addSubcommand15 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("riot-nickname").setDescription("Set your nickname to your Riot ID.").addStringOption(
          (option) => option.setName("copied-link").setDescription("Paste the link you copied after logging in here.").setRequired(false)
        )
      );
    }, "addSubcommand");
    execute15 = /* @__PURE__ */ __name(async (interaction, context) => {
      const guildCommand = guildOnly(interaction);
      if (guildCommand) return embedReply(guildCommand, true);
      const { env } = context;
      const user = getInvoker(interaction);
      const link = new WorkerCommandOptions(interaction).getString(
        "copied-link",
        false
      );
      if (!link) {
        const auth = await getAuth(env.NONCE_SECRET, user.id);
        const embed5 = new EmbedBuilder().setDescription(
          [
            `This expires <t:${Math.floor(Date.now() / 1e3) + NONCE_TTL_SECONDS}:R>`,
            "You will have to retry if you can't complete it in time.",
            "",
            "",
            `1. Open the [login page](${auth.url}).`,
            "2. Login to your Riot Account.",
            "3. Copy the link you were sent to. **It will look like an error page but that is ok!**",
            "4. Rerun this command, and set the copied-link option to the link you copied.",
            "5. Done!",
            "",
            "",
            "-# We do ***NOT*** store any data.",
            "-# You will need to redo this if you change your Riot username or tag."
          ].join("\n")
        );
        return embedReply(embed5, true);
      }
      let code = null;
      try {
        code = new URL(link).searchParams.get("code");
      } catch {
      }
      if (!code)
        return embedReply(
          errorEmbed("Something went wrong, did you paste the right link?"),
          true
        );
      const guildId = interaction.guild_id;
      return deferred(
        interaction,
        context,
        async () => {
          try {
            const { id_token } = await getToken(code);
            await verifyNonce(id_token, env.NONCE_SECRET, user.id);
            const riotTag = getUsername(id_token);
            const res = await botFetch(
              env,
              `/guilds/${guildId}/members/${user.id}`,
              {
                method: "PATCH",
                body: JSON.stringify({ nick: riotTag }),
                reason: "Linked to Riot Account"
              }
            );
            if (res.status === 404)
              return {
                embeds: [
                  errorEmbed(
                    "Couldn't find you in this server to rename."
                  ).toJSON()
                ]
              };
            if (!res.ok)
              return {
                embeds: [
                  errorEmbed(
                    "I can't change your nickname!\n Check my role position or permissions, or you may be the server owner."
                  ).toJSON()
                ]
              };
            return {
              embeds: [
                new EmbedBuilder().setDescription(`Nickname set to \`${riotTag}\`.`).toJSON()
              ]
            };
          } catch (err) {
            const description = err instanceof NoPendingLoginError ? err.message : `Failed to link account: ${err.message}`;
            return { embeds: [errorEmbed(description).toJSON()] };
          }
        },
        true
      );
    }, "execute");
  }
});

// src/worker/commands/utility/serverinfo.ts
var serverinfo_exports = {};
__export(serverinfo_exports, {
  addSubcommand: () => addSubcommand16,
  execute: () => execute16
});
var addSubcommand16, execute16;
var init_serverinfo = __esm({
  "src/worker/commands/utility/serverinfo.ts"() {
    "use strict";
    init_dist3();
    init_discord();
    init_respond();
    addSubcommand16 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("serverinfo").setDescription("Show information about this server.")
      );
    }, "addSubcommand");
    execute16 = /* @__PURE__ */ __name(async (interaction, context) => {
      const guildCommand = guildOnly(interaction);
      if (guildCommand) return embedReply(guildCommand, true);
      const guildId = interaction.guild_id;
      return deferred(interaction, context, async () => {
        const [guildRes, channelsRes] = await Promise.all([
          botFetch(context.env, `/guilds/${guildId}?with_counts=true`),
          botFetch(context.env, `/guilds/${guildId}/channels`)
        ]);
        if (!guildRes.ok)
          return {
            embeds: [
              errorEmbed(
                "-# I need to be added to this server to show its info."
              ).toJSON()
            ]
          };
        const guild = await guildRes.json();
        const channels = channelsRes.ok ? await channelsRes.json() : [];
        const created = snowflakeToUnix(guild.id);
        const embed5 = new EmbedBuilder().setTitle(guild.name).setThumbnail(guildIconUrl(guild)).addFields(
          { name: "Owner", value: userMention(guild.owner_id), inline: true },
          {
            name: "Members",
            value: (guild.approximate_member_count ?? 0).toLocaleString(),
            inline: true
          },
          { name: "Channels", value: String(channels.length), inline: true },
          { name: "Roles", value: String(guild.roles.length), inline: true },
          {
            name: "Boosts",
            value: `${guild.premium_subscription_count ?? 0} (Tier ${guild.premium_tier})`,
            inline: true
          },
          {
            name: "Created",
            value: `${timestamp(created, "F")}
${timestamp(created, "R")}`
          }
        ).setFooter({ text: `ID: ${guild.id}` });
        return { embeds: [embed5.toJSON()] };
      });
    }, "execute");
  }
});

// src/worker/utility/getTimezoneTimestamps/index.ts
var getTimezoneTimestamps;
var init_getTimezoneTimestamps = __esm({
  "src/worker/utility/getTimezoneTimestamps/index.ts"() {
    "use strict";
    getTimezoneTimestamps = /* @__PURE__ */ __name((timeZone) => {
      const now = /* @__PURE__ */ new Date();
      const parts = Object.fromEntries(
        new Intl.DateTimeFormat("en-US", {
          timeZone,
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          hourCycle: "h23"
        }).formatToParts(now).map(({ type, value }) => [type, Number(value)])
      );
      const secondsSinceMidnight = (parts.hour ?? 0) * 3600 + (parts.minute ?? 0) * 60 + (parts.second ?? 0);
      const midnightUnix = Math.floor(now.getTime() / 1e3) - secondsSinceMidnight;
      const current = new Intl.DateTimeFormat("en-US", {
        timeZone,
        weekday: "short",
        hour: "numeric",
        minute: "2-digit"
      }).format(now);
      return {
        midnight: `<t:${midnightUnix}:t>`,
        current
      };
    }, "getTimezoneTimestamps");
  }
});

// src/worker/commands/utility/timezone.ts
var timezone_exports = {};
__export(timezone_exports, {
  addSubcommand: () => addSubcommand17,
  execute: () => execute17
});
var addSubcommand17, execute17;
var init_timezone = __esm({
  "src/worker/commands/utility/timezone.ts"() {
    "use strict";
    init_dist3();
    init_discord();
    init_getTimezoneTimestamps();
    init_options();
    init_respond();
    addSubcommand17 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("timezone").setDescription("Check someones timezone.").addUserOption(
          (option) => option.setName("user").setDescription("The user whose timezone you want to check.").setRequired(true)
        )
      );
    }, "addSubcommand");
    execute17 = /* @__PURE__ */ __name(async (interaction, context) => {
      const user = new WorkerCommandOptions(interaction).getUser("user", true);
      return deferred(interaction, context, async () => {
        const req = await fetch(
          `https://timezone.creations.works/v1/get?id=${user.id}`
        );
        const res = await req.json();
        if (res?.message || !res?.user)
          return {
            content: `${userMention(user.id)} isn't setup with TimezoneDB, tell them to signup and set their timezone!
<https://timezone.creations.works/v1/auth/discord?redirect=/>`
          };
        const timestamps = getTimezoneTimestamps(res.timezone);
        const embed5 = new EmbedBuilder().setTitle(`${user.global_name || user.username}'s Timezone`).setURL(`https://discord.com/users/${user.id}`).addFields(
          { name: "Timezone", value: res.timezone },
          { name: "Midnight", value: timestamps.midnight, inline: true },
          { name: "Current Time", value: timestamps.current, inline: true }
        ).setThumbnail(customAvatarUrl(user)).setFooter({
          text: "Powered by TimezoneDB",
          iconURL: "https://heliopolis.live/atums.png"
        }).setTimestamp();
        return { embeds: [embed5.toJSON()] };
      });
    }, "execute");
  }
});

// src/worker/commands/utility/userinfo.ts
var userinfo_exports = {};
__export(userinfo_exports, {
  addSubcommand: () => addSubcommand18,
  execute: () => execute18
});
var formatBadge, getBadges, addSubcommand18, execute18;
var init_userinfo = __esm({
  "src/worker/commands/utility/userinfo.ts"() {
    "use strict";
    init_dist3();
    init_v10();
    init_discord();
    init_options();
    init_respond();
    formatBadge = /* @__PURE__ */ __name((name) => name.replace(/([a-z0-9])([A-Z])/g, "$1 $2"), "formatBadge");
    getBadges = /* @__PURE__ */ __name((flags) => Object.entries(UserFlags).filter(
      ([, value]) => typeof value === "number" && value !== 0 && (flags & value) === value
    ).map(([name]) => formatBadge(name)), "getBadges");
    addSubcommand18 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("userinfo").setDescription("Show information about a user.").addUserOption(
          (option) => option.setName("user").setDescription("The user you want to look up. Defaults to you.").setRequired(false)
        )
      );
    }, "addSubcommand");
    execute18 = /* @__PURE__ */ __name(async (interaction, context) => {
      const options = new WorkerCommandOptions(interaction);
      const invoker = getInvoker(interaction);
      const target = options.getUser("user", false) ?? invoker;
      const member = target.id === invoker.id ? interaction.member : options.getMember("user");
      return deferred(interaction, context, async () => {
        const fetched = await botFetch(context.env, `/users/${target.id}`).then((res) => res.ok ? res.json() : target).catch(() => target);
        const user = { ...target, ...fetched };
        const badges = getBadges(user.public_flags ?? 0);
        const created = snowflakeToUnix(user.id);
        const embed5 = new EmbedBuilder().setTitle(`${user.global_name || user.username}`).setURL(`https://discord.com/users/${user.id}`).setThumbnail(avatarUrl(user, { size: 512 })).setColor(user.accent_color ?? null).addFields(
          { name: "Username", value: user.username, inline: true },
          { name: "ID", value: user.id, inline: true },
          { name: "Bot", value: user.bot ? "Yes" : "No", inline: true },
          {
            name: "Account Created",
            value: `${timestamp(created, "f")}
${timestamp(created, "R")}`
          }
        );
        if (member?.joined_at) {
          const joined = isoToUnix(member.joined_at);
          embed5.addFields(
            {
              name: "Joined Server",
              value: `${timestamp(joined, "f")}
${timestamp(joined, "R")}`
            },
            {
              // The @everyone role is not in this list, so no "- 1" needed.
              name: "Roles",
              value: String(member.roles.length),
              inline: true
            }
          );
        }
        if (badges.length) {
          embed5.addFields({ name: "Badges", value: badges.join(", ") });
        }
        const banner = bannerUrl(user);
        if (banner) embed5.setImage(banner);
        return { embeds: [embed5.toJSON()] };
      });
    }, "execute");
  }
});

// src/worker/games/start.ts
var start_exports = {};
__export(start_exports, {
  clickGame: () => clickGame,
  startGame: () => startGame
});
var startGame, clickGame;
var init_start = __esm({
  "src/worker/games/start.ts"() {
    "use strict";
    startGame = /* @__PURE__ */ __name(async (interaction, { env }, game) => {
      const stub = env.GAMES.get(env.GAMES.idFromName(interaction.id));
      const response = await stub.fetch("https://game/start", {
        method: "POST",
        body: JSON.stringify({ interaction, game })
      });
      return response;
    }, "startGame");
    clickGame = /* @__PURE__ */ __name(async (interaction, { env }) => {
      const id = interaction.data.custom_id.split(":")[1];
      if (!id) return new Response("Bad custom_id", { status: 400 });
      const stub = env.GAMES.get(env.GAMES.idFromName(id));
      const response = await stub.fetch("https://game/click", {
        method: "POST",
        body: JSON.stringify({ interaction })
      });
      return response;
    }, "clickGame");
  }
});

// src/worker/commands/games/2048.ts
var __exports = {};
__export(__exports, {
  addSubcommand: () => addSubcommand19,
  execute: () => execute19
});
var addSubcommand19, execute19;
var init__ = __esm({
  "src/worker/commands/games/2048.ts"() {
    "use strict";
    init_start();
    addSubcommand19 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("2048").setDescription(
          "A game where the player needs to merge numbers until reaching 2048."
        )
      );
    }, "addSubcommand");
    execute19 = /* @__PURE__ */ __name((interaction, context) => startGame(interaction, context, "2048"), "execute");
  }
});

// src/worker/commands/games/connectfour.ts
var connectfour_exports = {};
__export(connectfour_exports, {
  addSubcommand: () => addSubcommand20,
  execute: () => execute20
});
var addSubcommand20, execute20;
var init_connectfour = __esm({
  "src/worker/commands/games/connectfour.ts"() {
    "use strict";
    init_start();
    addSubcommand20 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("connectfour").setDescription("The Connect 4 game.").addUserOption(
          (option) => option.setName("user").setDescription("The user you wanna play against").setRequired(true)
        )
      );
    }, "addSubcommand");
    execute20 = /* @__PURE__ */ __name((interaction, context) => startGame(interaction, context, "connectfour"), "execute");
  }
});

// src/worker/commands/games/flood.ts
var flood_exports = {};
__export(flood_exports, {
  addSubcommand: () => addSubcommand21,
  execute: () => execute21
});
var addSubcommand21, execute21;
var init_flood = __esm({
  "src/worker/commands/games/flood.ts"() {
    "use strict";
    init_start();
    addSubcommand21 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("flood").setDescription(
          "A game where the player needs to make the whole board a single emoji."
        )
      );
    }, "addSubcommand");
    execute21 = /* @__PURE__ */ __name((interaction, context) => startGame(interaction, context, "flood"), "execute");
  }
});

// src/worker/commands/games/memorymatcher.ts
var memorymatcher_exports = {};
__export(memorymatcher_exports, {
  addSubcommand: () => addSubcommand22,
  execute: () => execute22
});
var addSubcommand22, execute22;
var init_memorymatcher = __esm({
  "src/worker/commands/games/memorymatcher.ts"() {
    "use strict";
    init_start();
    addSubcommand22 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("memorymatcher").setDescription("A game where the player to find all the pairs.")
      );
    }, "addSubcommand");
    execute22 = /* @__PURE__ */ __name((interaction, context) => startGame(interaction, context, "memorymatcher"), "execute");
  }
});

// src/worker/commands/games/minesweeper.ts
var minesweeper_exports = {};
__export(minesweeper_exports, {
  addSubcommand: () => addSubcommand23,
  execute: () => execute23
});
var addSubcommand23, execute23;
var init_minesweeper = __esm({
  "src/worker/commands/games/minesweeper.ts"() {
    "use strict";
    init_start();
    addSubcommand23 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("minesweeper").setDescription(
          "A game where the player needs to click on all tiles except the mines."
        )
      );
    }, "addSubcommand");
    execute23 = /* @__PURE__ */ __name((interaction, context) => startGame(interaction, context, "minesweeper"), "execute");
  }
});

// src/worker/commands/games/rockpaperscissors.ts
var rockpaperscissors_exports = {};
__export(rockpaperscissors_exports, {
  addSubcommand: () => addSubcommand24,
  execute: () => execute24
});
var addSubcommand24, execute24;
var init_rockpaperscissors = __esm({
  "src/worker/commands/games/rockpaperscissors.ts"() {
    "use strict";
    init_start();
    addSubcommand24 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("rockpaperscissors").setDescription("The Rock Paper Scissors game.").addUserOption(
          (option) => option.setName("user").setDescription("The user you wanna play against").setRequired(true)
        )
      );
    }, "addSubcommand");
    execute24 = /* @__PURE__ */ __name((interaction, context) => startGame(interaction, context, "rockpaperscissors"), "execute");
  }
});

// src/worker/commands/games/tictactoe.ts
var tictactoe_exports = {};
__export(tictactoe_exports, {
  addSubcommand: () => addSubcommand25,
  execute: () => execute25
});
var addSubcommand25, execute25;
var init_tictactoe = __esm({
  "src/worker/commands/games/tictactoe.ts"() {
    "use strict";
    init_start();
    addSubcommand25 = /* @__PURE__ */ __name((data) => {
      data.addSubcommand(
        (cmd) => cmd.setName("tictactoe").setDescription("The Tic Tac Toe game.").addUserOption(
          (option) => option.setName("user").setDescription("The user you wanna play against").setRequired(true)
        )
      );
    }, "addSubcommand");
    execute25 = /* @__PURE__ */ __name((interaction, context) => startGame(interaction, context, "tictactoe"), "execute");
  }
});

// src/worker/commands/registry.ts
var fun, utility, games, groups;
var init_registry = __esm({
  "src/worker/commands/registry.ts"() {
    "use strict";
    fun = {
      "8ball": /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_ball2(), ball_exports)), "8ball"),
      choose: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_choose(), choose_exports)), "choose"),
      coinflip: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_coinflip(), coinflip_exports)), "coinflip"),
      commit: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_commit(), commit_exports)), "commit"),
      decision: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_decision(), decision_exports)), "decision"),
      isgay: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_isgay(), isgay_exports)), "isgay"),
      rate: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_rate(), rate_exports)), "rate"),
      roll: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_roll(), roll_exports)), "roll"),
      ship: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_ship(), ship_exports)), "ship"),
      song: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_song(), song_exports)), "song")
    };
    utility = {
      "apply-style": /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_apply_style(), apply_style_exports)), "apply-style"),
      avatar: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_avatar(), avatar_exports)), "avatar"),
      botinfo: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_botinfo(), botinfo_exports)), "botinfo"),
      ping: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_ping(), ping_exports)), "ping"),
      "riot-nickname": /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_riot_nickname(), riot_nickname_exports)), "riot-nickname"),
      serverinfo: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_serverinfo(), serverinfo_exports)), "serverinfo"),
      timezone: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_timezone(), timezone_exports)), "timezone"),
      userinfo: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_userinfo(), userinfo_exports)), "userinfo")
    };
    games = {
      "2048": /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init__(), __exports)), "2048"),
      connectfour: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_connectfour(), connectfour_exports)), "connectfour"),
      flood: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_flood(), flood_exports)), "flood"),
      memorymatcher: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_memorymatcher(), memorymatcher_exports)), "memorymatcher"),
      minesweeper: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_minesweeper(), minesweeper_exports)), "minesweeper"),
      rockpaperscissors: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_rockpaperscissors(), rockpaperscissors_exports)), "rockpaperscissors"),
      tictactoe: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_tictactoe(), tictactoe_exports)), "tictactoe")
    };
    groups = [
      { name: "fun", description: "Have some fun.", subcommands: fun },
      { name: "utility", description: "Snoop around.", subcommands: utility },
      { name: "games", description: "Play a game.", subcommands: games }
    ];
  }
});

// src/worker/commands/fun/index.ts
var fun_exports = {};
__export(fun_exports, {
  execute: () => execute26
});
async function execute26(interaction, context) {
  const options = new WorkerCommandOptions(interaction);
  const group = options.getSubcommandGroup();
  const subcommand = options.getSubcommand();
  const load = !group && subcommand ? fun[subcommand] : void 0;
  if (load) {
    const { execute: execute29 } = await load();
    return await execute29(interaction, context);
  }
  return Response.json(
    {
      type: InteractionResponseType.ChannelMessageWithSource,
      data: { content: "Unknown subcommand.", flags: MessageFlags.Ephemeral }
    },
    { status: 400 }
  );
}
var init_fun = __esm({
  "src/worker/commands/fun/index.ts"() {
    "use strict";
    init_v10();
    init_options();
    init_registry();
    __name(execute26, "execute");
  }
});

// src/worker/commands/utility/index.ts
var utility_exports = {};
__export(utility_exports, {
  execute: () => execute27
});
async function execute27(interaction, context) {
  const options = new WorkerCommandOptions(interaction);
  const group = options.getSubcommandGroup();
  const subcommand = options.getSubcommand();
  const load = !group && subcommand ? utility[subcommand] : void 0;
  if (load) {
    const { execute: execute29 } = await load();
    return await execute29(interaction, context);
  }
  return Response.json(
    {
      type: InteractionResponseType.ChannelMessageWithSource,
      data: { content: "Unknown subcommand.", flags: MessageFlags.Ephemeral }
    },
    { status: 400 }
  );
}
var init_utility = __esm({
  "src/worker/commands/utility/index.ts"() {
    "use strict";
    init_v10();
    init_options();
    init_registry();
    __name(execute27, "execute");
  }
});

// src/worker/commands/games/index.ts
var games_exports = {};
__export(games_exports, {
  execute: () => execute28
});
async function execute28(interaction, context) {
  const options = new WorkerCommandOptions(interaction);
  const group = options.getSubcommandGroup();
  const subcommand = options.getSubcommand();
  const load = !group && subcommand ? games[subcommand] : void 0;
  if (load) {
    const { execute: execute29 } = await load();
    return await execute29(interaction, context);
  }
  return Response.json(
    {
      type: InteractionResponseType.ChannelMessageWithSource,
      data: { content: "Unknown subcommand.", flags: MessageFlags.Ephemeral }
    },
    { status: 400 }
  );
}
var init_games = __esm({
  "src/worker/commands/games/index.ts"() {
    "use strict";
    init_v10();
    init_options();
    init_registry();
    __name(execute28, "execute");
  }
});

// src/worker/index.ts
init_v10();
var import_discord_interactions = __toESM(require_dist(), 1);

// src/worker/events/index.ts
init_v10();

// src/worker/events/applicationAuthorized.ts
init_v10();

// src/worker/utility/dm.ts
init_discord();
var sendDirectMessage = /* @__PURE__ */ __name(async (env, userId, message) => {
  const channelRes = await botFetch(env, "/users/@me/channels", {
    method: "POST",
    body: JSON.stringify({ recipient_id: userId })
  });
  if (!channelRes.ok)
    return {
      ok: false,
      status: channelRes.status,
      error: await channelRes.text()
    };
  const { id } = await channelRes.json();
  const res = await botFetch(env, `/channels/${id}/messages`, {
    method: "POST",
    body: JSON.stringify(message)
  });
  if (!res.ok)
    return { ok: false, status: res.status, error: await res.text() };
  return { ok: true };
}, "sendDirectMessage");

// src/worker/events/applicationAuthorized.ts
init_style();

// src/worker/events/welcome.ts
init_dist3();
var welcomeMessage = /* @__PURE__ */ __name(() => ({
  embeds: [
    new EmbedBuilder().setTitle("Thanks for adding me!").setColor(5793266).setDescription(
      [
        "I am on your account now. My commands work in servers, DMs, and group chats.",
        "",
        "**Try these**",
        "`/fun coinflip` flip a coin",
        "`/games tictactoe` play against a friend",
        "`/utility userinfo` look up a user",
        "",
        "Type `/` and pick my icon to see everything I can do."
      ].join("\n")
    ).toJSON()
  ]
}), "welcomeMessage");

// src/worker/events/applicationAuthorized.ts
var STYLE_RETRIES = 3;
var handleApplicationAuthorized = /* @__PURE__ */ __name(async (env, data) => {
  if (data.integration_type === ApplicationIntegrationType.GuildInstall && data.guild && data.scopes.includes(OAuth2Scopes.Bot)) {
    const result = await applyStyle(env, data.guild.id, {
      retries: STYLE_RETRIES
    });
    if (result.ok) console.log("Applied name style in guild", data.guild.id);
    else
      console.error(
        "Name style failed in guild",
        data.guild.id,
        result.status,
        result.error
      );
    return;
  }
  if (data.integration_type === ApplicationIntegrationType.UserInstall) {
    const result = await sendDirectMessage(env, data.user.id, welcomeMessage());
    if (result.ok) console.log("Sent welcome DM to user", data.user.id);
    else
      console.warn(
        "Welcome DM not sent to user",
        data.user.id,
        result.status,
        result.error
      );
  }
}, "handleApplicationAuthorized");

// src/worker/events/index.ts
var handleEvent = /* @__PURE__ */ __name(async (env, payload) => {
  if (payload.type !== ApplicationWebhookType.Event) return;
  switch (payload.event.type) {
    case ApplicationWebhookEventType.ApplicationAuthorized:
      await handleApplicationAuthorized(env, payload.event.data);
      return;
    default:
      return;
  }
}, "handleEvent");
var receiveWebhookEvent = /* @__PURE__ */ __name((body, env, waitUntil) => {
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  if (payload.type === ApplicationWebhookType.Event) {
    waitUntil(
      handleEvent(env, payload).catch(
        (error) => console.error("Webhook event failed:", error)
      )
    );
  }
  return new Response(null, { status: 204 });
}, "receiveWebhookEvent");

// src/worker/site/api.ts
init_v10();

// src/worker/commands/definitions.ts
init_dist3();
init_v10();
init_registry();
var buildGroup = /* @__PURE__ */ __name(async (group) => {
  const data = new SlashCommandBuilder().setName(group.name).setDescription(group.description).setIntegrationTypes(
    ApplicationIntegrationType.GuildInstall,
    ApplicationIntegrationType.UserInstall
  ).setContexts(
    InteractionContextType.BotDM,
    InteractionContextType.Guild,
    InteractionContextType.PrivateChannel
  );
  for (const load of Object.values(group.subcommands)) {
    (await load()).addSubcommand(data);
  }
  return data;
}, "buildGroup");

// src/worker/site/api.ts
init_registry();
init_discord();
var STATS_TTL_MS = 6e4;
var FETCH_TIMEOUT_MS = 5e3;
var FALLBACK_AVATAR = "https://ipv4.army/pfp.png";
var PERMISSIONS = PermissionFlagsBits.SendMessages | PermissionFlagsBits.SendVoiceMessages | PermissionFlagsBits.AttachFiles | PermissionFlagsBits.ManageNicknames;
var installUrl = /* @__PURE__ */ __name((clientId, kind) => `https://discord.com/oauth2/authorize?${new URLSearchParams(
  kind === "guild" ? {
    client_id: clientId,
    scope: "bot applications.commands",
    permissions: PERMISSIONS.toString(),
    integration_type: "0"
  } : {
    client_id: clientId,
    scope: "applications.commands",
    integration_type: "1"
  }
)}`, "installUrl");
var fetchUptime = /* @__PURE__ */ __name(async () => {
  try {
    const response = await fetch("https://status.ipv4.army/sections", {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
    });
    if (!response.ok) return null;
    const section = (await response.text()).split("Discord Bot")[1] ?? "";
    return section.match(/(\d+(?:\.\d+)?)%/)?.[1] ?? null;
  } catch {
    return null;
  }
}, "fetchUptime");
var buildStats = /* @__PURE__ */ __name(async (env) => {
  const [res, uptime] = await Promise.all([
    botFetch(env, "/applications/@me"),
    fetchUptime()
  ]);
  if (!res.ok) throw new Error(`Discord returned ${res.status}`);
  const app = await res.json();
  return {
    name: app.name,
    description: app.description,
    avatar: app.icon ? `https://cdn.discordapp.com/app-icons/${app.id}/${app.icon}.png?size=256` : FALLBACK_AVATAR,
    guilds: app.approximate_guild_count ?? 0,
    userInstalls: app.approximate_user_install_count ?? 0,
    commands: groups.reduce((n3, g2) => n3 + Object.keys(g2.subcommands).length, 0),
    uptime,
    inviteUrl: installUrl(app.id, "guild"),
    userInstallUrl: installUrl(app.id, "user")
  };
}, "buildStats");
var cachedStats = null;
var pendingStats = null;
var getStats = /* @__PURE__ */ __name(async (env) => {
  if (cachedStats && cachedStats.expires > Date.now()) return cachedStats.value;
  pendingStats ??= buildStats(env).then((value) => {
    cachedStats = { value, expires: Date.now() + STATS_TTL_MS };
    return value;
  }).finally(() => {
    pendingStats = null;
  });
  try {
    return await pendingStats;
  } catch (error) {
    if (cachedStats) return cachedStats.value;
    throw error;
  }
}, "getStats");
var cachedCommands = null;
var getCommands = /* @__PURE__ */ __name(async () => {
  if (cachedCommands) return cachedCommands;
  const list = [];
  for (const group of groups) {
    const json = (await buildGroup(group)).toJSON();
    for (const sub of json.options ?? []) {
      const s4 = sub;
      list.push({
        name: `${group.name} ${s4.name}`,
        group: group.name,
        description: s4.description,
        options: (s4.options ?? []).map((o3) => ({
          name: o3.name,
          description: o3.description,
          required: Boolean(o3.required),
          type: o3.type
        }))
      });
    }
  }
  cachedCommands = list;
  return list;
}, "getCommands");
var handleApi = /* @__PURE__ */ __name(async (request2, env, path) => {
  if (!path.startsWith("/api/")) return null;
  if (request2.method !== "GET" && request2.method !== "HEAD")
    return new Response("Method not allowed", { status: 405 });
  try {
    if (path === "/api/ok") return new Response(null, { status: 200 });
    if (path === "/api/stats")
      return Response.json(await getStats(env), {
        headers: { "Cache-Control": "public, max-age=30" }
      });
    if (path === "/api/commands")
      return Response.json(await getCommands(), {
        headers: { "Cache-Control": "public, max-age=300" }
      });
  } catch (error) {
    console.error("API request failed:", path, error);
    return Response.json({ error: "Unavailable" }, { status: 503 });
  }
  return Response.json({ error: "Not found" }, { status: 404 });
}, "handleApi");

// src/worker/games/room.ts
init_v10();
init_discord();
init_options();

// src/worker/games/message.ts
init_v10();
var toPayload = /* @__PURE__ */ __name((render2) => ({
  content: render2.content,
  embeds: render2.embeds,
  components: render2.components,
  allowed_mentions: render2.allowedMentions,
  attachments: render2.files?.map((file, id) => ({ id, filename: file.name }))
}), "toPayload");
var toBody = /* @__PURE__ */ __name((json, files) => {
  if (!files?.length)
    return {
      body: JSON.stringify(json),
      headers: { "Content-Type": "application/json" }
    };
  const form = new FormData();
  form.append("payload_json", JSON.stringify(json));
  files.forEach((file, i3) => {
    form.append(
      `files[${i3}]`,
      new Blob([file.data], { type: "image/png" }),
      file.name
    );
  });
  return { body: form, headers: {} };
}, "toBody");
var callback = /* @__PURE__ */ __name((type, render2, ephemeral = false) => {
  const data = render2 ? {
    ...toPayload(render2),
    flags: ephemeral ? MessageFlags.Ephemeral : void 0
  } : void 0;
  const json = data ? { type, data } : { type };
  if (!render2?.files?.length) return Response.json(json);
  const { body } = toBody(json, render2.files);
  return new Response(body);
}, "callback");
var privateMessage = /* @__PURE__ */ __name((content) => callback(InteractionResponseType.ChannelMessageWithSource, { content }, true), "privateMessage");
var ack = /* @__PURE__ */ __name(() => callback(InteractionResponseType.DeferredMessageUpdate), "ack");
var update = /* @__PURE__ */ __name((render2) => callback(InteractionResponseType.UpdateMessage, render2), "update");

// src/worker/games/png.ts
var hex = /* @__PURE__ */ __name((value) => [
  Number.parseInt(value.slice(1, 3), 16),
  Number.parseInt(value.slice(3, 5), 16),
  Number.parseInt(value.slice(5, 7), 16)
], "hex");
var crcTable = (() => {
  const table = new Uint32Array(256);
  for (let n3 = 0; n3 < 256; n3++) {
    let c3 = n3;
    for (let k2 = 0; k2 < 8; k2++) c3 = c3 & 1 ? 3988292384 ^ c3 >>> 1 : c3 >>> 1;
    table[n3] = c3 >>> 0;
  }
  return table;
})();
var crc32 = /* @__PURE__ */ __name((bytes) => {
  let c3 = 4294967295;
  for (const byte of bytes)
    c3 = crcTable[(c3 ^ byte) & 255] ^ c3 >>> 8;
  return (c3 ^ 4294967295) >>> 0;
}, "crc32");
var chunk = /* @__PURE__ */ __name((type, data) => {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i3 = 0; i3 < 4; i3++) out[4 + i3] = type.charCodeAt(i3);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}, "chunk");
var deflate = /* @__PURE__ */ __name(async (bytes) => {
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}, "deflate");
var Canvas = class {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.data = new Uint8Array(width * height * 3);
  }
  width;
  height;
  static {
    __name(this, "Canvas");
  }
  data;
  blend(x2, y2, color, alpha) {
    if (x2 < 0 || y2 < 0 || x2 >= this.width || y2 >= this.height || alpha <= 0)
      return;
    const i3 = (y2 * this.width + x2) * 3;
    for (let c3 = 0; c3 < 3; c3++) {
      const dst = this.data[i3 + c3];
      this.data[i3 + c3] = Math.round(dst + (color[c3] - dst) * alpha);
    }
  }
  fillRect(x2, y2, w2, h3, color) {
    for (let py = y2; py < y2 + h3; py++)
      for (let px = x2; px < x2 + w2; px++) this.blend(px, py, color, 1);
  }
  /** Rounded rectangle with smooth corners. */
  fillRoundRect(x2, y2, w2, h3, radius, color, opacity = 1) {
    const cx = x2 + w2 / 2;
    const cy = y2 + h3 / 2;
    const hx = w2 / 2 - radius;
    const hy = h3 / 2 - radius;
    for (let py = Math.floor(y2); py < Math.ceil(y2 + h3); py++) {
      for (let px = Math.floor(x2); px < Math.ceil(x2 + w2); px++) {
        const qx = Math.abs(px + 0.5 - cx) - hx;
        const qy = Math.abs(py + 0.5 - cy) - hy;
        const distance = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius;
        const coverage = Math.min(1, Math.max(0, 0.5 - distance));
        this.blend(px, py, color, coverage * opacity);
      }
    }
  }
  async toPng() {
    const stride = this.width * 3;
    const raw = new Uint8Array((stride + 1) * this.height);
    for (let y2 = 0; y2 < this.height; y2++) {
      raw.set(
        this.data.subarray(y2 * stride, (y2 + 1) * stride),
        y2 * (stride + 1) + 1
      );
    }
    const header = new Uint8Array(13);
    const view = new DataView(header.buffer);
    view.setUint32(0, this.width);
    view.setUint32(4, this.height);
    header[8] = 8;
    header[9] = 2;
    const signature = Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10);
    const parts = [
      signature,
      chunk("IHDR", header),
      chunk("IDAT", await deflate(raw)),
      chunk("IEND", new Uint8Array(0))
    ];
    const png = new Uint8Array(parts.reduce((n3, part) => n3 + part.length, 0));
    let offset = 0;
    for (const part of parts) {
      png.set(part, offset);
      offset += part.length;
    }
    return png;
  }
};
var FONT = {
  "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
  "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  "3": [".###.", "#...#", "....#", "..##.", "....#", "#...#", ".###."],
  "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
  "6": [".###.", "#....", "#....", "####.", "#...#", "#...#", ".###."],
  "7": ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
  "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  "9": [".###.", "#...#", "#...#", ".####", "....#", "...#.", ".##.."]
};
var drawNumber = /* @__PURE__ */ __name((canvas, text, centerX, centerY, scale, color) => {
  const gap = scale;
  const width = text.length * 5 * scale + (text.length - 1) * gap;
  const height = 7 * scale;
  let left = Math.round(centerX - width / 2);
  const top = Math.round(centerY - height / 2);
  for (const char of text) {
    const glyph = FONT[char];
    if (glyph) {
      glyph.forEach((line, gy) => {
        [...line].forEach((pixel, gx) => {
          if (pixel === "#")
            canvas.fillRect(
              left + gx * scale,
              top + gy * scale,
              scale,
              scale,
              color
            );
        });
      });
    }
    left += 5 * scale + gap;
  }
}, "drawNumber");
var PALETTE = {
  bg: hex("#faf8ef"),
  board: hex("#bbada0"),
  empty: hex("#cdc1b4"),
  textDark: hex("#776e65"),
  textLight: hex("#f9f6f2"),
  unknown: hex("#3c3a32"),
  tiles: /* @__PURE__ */ new Map([
    [2, hex("#eee4da")],
    [4, hex("#ede0c8")],
    [8, hex("#f2b179")],
    [16, hex("#f59563")],
    [32, hex("#f67c5f")],
    [64, hex("#f65e3b")],
    [128, hex("#edcf72")],
    [256, hex("#edcc61")],
    [512, hex("#edc850")],
    [1024, hex("#edc53f")],
    [2048, hex("#edc22e")]
  ])
};
var render2048 = /* @__PURE__ */ __name(async (board, size = 4) => {
  const tile = 88;
  const gap = 12;
  const padding = 20;
  const total = padding * 2 + size * tile + (size - 1) * gap;
  const canvas = new Canvas(total, total);
  canvas.fillRect(0, 0, total, total, PALETTE.bg);
  const boardSize = size * tile + (size - 1) * gap + 16;
  canvas.fillRoundRect(
    padding - 8,
    padding - 8,
    boardSize,
    boardSize,
    8,
    PALETTE.board
  );
  for (let r3 = 0; r3 < size; r3++) {
    for (let c3 = 0; c3 < size; c3++) {
      const x2 = padding + c3 * (tile + gap);
      const y2 = padding + r3 * (tile + gap);
      const exponent = board[r3 * size + c3] ?? 0;
      const value = exponent > 0 ? 2 ** exponent : 0;
      canvas.fillRoundRect(
        x2 - 1,
        y2 - 1,
        tile + 2,
        tile + 2,
        7,
        [0, 0, 0],
        0.07
      );
      canvas.fillRoundRect(
        x2,
        y2,
        tile,
        tile,
        6,
        value === 0 ? PALETTE.empty : PALETTE.tiles.get(value) ?? PALETTE.unknown
      );
      if (value !== 0) {
        const text = String(value);
        const scale = text.length <= 2 ? 6 : text.length === 3 ? 4 : 3;
        drawNumber(
          canvas,
          text,
          x2 + tile / 2,
          y2 + tile / 2 + 1,
          scale,
          value <= 4 ? PALETTE.textDark : PALETTE.textLight
        );
      }
    }
  }
  return await canvas.toPng();
}, "render2048");

// src/worker/games/util.ts
init_v10();
var colors = {
  green: 2600544,
  red: 15158332,
  yellow: 16236389,
  blue: 2719929,
  blurple: 5793266
};
var ZWSP = "\u200B";
var mention = /* @__PURE__ */ __name((player) => `<@${typeof player === "string" ? player : player.id}>`, "mention");
var customId = /* @__PURE__ */ __name((ctx, action) => `g:${ctx.id}:${action}`, "customId");
var author = /* @__PURE__ */ __name((ctx) => ({
  name: ctx.player.name,
  icon_url: ctx.player.avatar
}), "author");
var versus = /* @__PURE__ */ __name((ctx) => ({
  text: `${ctx.player.name} vs ${ctx.opponent?.name ?? "?"}`
}), "versus");
var button = /* @__PURE__ */ __name((options) => ({
  type: ComponentType.Button,
  style: options.style ?? ButtonStyle.Secondary,
  custom_id: options.id,
  label: options.label,
  emoji: options.emoji ? { name: options.emoji } : void 0,
  disabled: options.disabled ?? false
}), "button");
var row = /* @__PURE__ */ __name((...buttons2) => ({
  type: ComponentType.ActionRow,
  components: buttons2
}), "row");
var randomInt = /* @__PURE__ */ __name((maxExclusive) => Math.floor(Math.random() * maxExclusive), "randomInt");
var shuffle = /* @__PURE__ */ __name((array) => {
  for (let i3 = array.length - 1; i3 > 0; i3--) {
    const j2 = randomInt(i3 + 1);
    [array[i3], array[j2]] = [array[j2], array[i3]];
  }
  return array;
}, "shuffle");

// src/worker/games/impl/2048.ts
var LENGTH = 4;
var EMOJIS = { up: "\u{1F53C}", down: "\u{1F53D}", right: "\u25B6\uFE0F", left: "\u25C0\uFE0F" };
var move = /* @__PURE__ */ __name((pos, direction) => {
  if (direction === "up") return { x: pos.x, y: pos.y - 1 };
  if (direction === "down") return { x: pos.x, y: pos.y + 1 };
  if (direction === "left") return { x: pos.x - 1, y: pos.y };
  return { x: pos.x + 1, y: pos.y };
}, "move");
var opposite = /* @__PURE__ */ __name((direction) => direction === "up" ? "down" : direction === "down" ? "up" : direction === "left" ? "right" : "left", "opposite");
var inside = /* @__PURE__ */ __name((pos) => pos.x >= 0 && pos.y >= 0 && pos.x < LENGTH && pos.y < LENGTH, "inside");
var at = /* @__PURE__ */ __name((state, pos) => state.board[pos.y * LENGTH + pos.x] ?? 0, "at");
var set = /* @__PURE__ */ __name((state, pos, value) => {
  state.board[pos.y * LENGTH + pos.x] = value;
}, "set");
var placeRandomTile = /* @__PURE__ */ __name((state) => {
  const empty = state.board.flatMap(
    (value, index2) => value === 0 ? [index2] : []
  );
  if (!empty.length) return;
  const index = empty[randomInt(empty.length)];
  state.board[index] = Math.random() > 0.8 ? 2 : 1;
}, "placeRandomTile");
var shift = /* @__PURE__ */ __name((state, pos, direction, merged) => {
  const tile = at(state, pos);
  if (tile === 0) return false;
  let target = pos;
  for (; ; ) {
    target = move(target, direction);
    const targetTile = inside(target) ? at(state, target) : 0;
    const blocked = !inside(target) || targetTile !== 0 && targetTile !== tile || merged.some((p3) => p3.x === target.x && p3.y === target.y);
    if (blocked) {
      const back = move(target, opposite(direction));
      if (back.x === pos.x && back.y === pos.y) return false;
      set(state, pos, 0);
      set(state, back, tile);
      return true;
    }
    if (targetTile === tile) {
      set(state, target, targetTile + 1);
      state.score += Math.floor(at(state, target) ** 2);
      set(state, pos, 0);
      merged.push(target);
      return true;
    }
  }
}, "shift");
var shiftBoard = /* @__PURE__ */ __name((state, direction) => {
  const merged = [];
  let moved = false;
  const vertical = direction === "up" || direction === "down";
  const forward = direction === "up" || direction === "left";
  for (let a3 = 0; a3 < LENGTH; a3++) {
    const order = forward ? Array.from({ length: LENGTH - 1 }, (_2, i3) => i3 + 1) : Array.from({ length: LENGTH - 1 }, (_2, i3) => LENGTH - 2 - i3);
    for (const b2 of order) {
      const pos = vertical ? { x: a3, y: b2 } : { x: b2, y: a3 };
      moved = shift(state, pos, direction, merged) || moved;
    }
  }
  return moved;
}, "shiftBoard");
var isGameOver = /* @__PURE__ */ __name((state) => {
  let full = true;
  let moves = 0;
  for (let y2 = 0; y2 < LENGTH; y2++) {
    for (let x2 = 0; x2 < LENGTH; x2++) {
      const tile = at(state, { x: x2, y: y2 });
      if (tile === 0) full = false;
      for (const direction of ["down", "left", "right", "up"]) {
        const next = move({ x: x2, y: y2 }, direction);
        if (inside(next) && (at(state, next) === 0 || at(state, next) === tile))
          moves++;
      }
    }
  }
  return full && moves === 0;
}, "isGameOver");
var components = /* @__PURE__ */ __name((ctx, disabled = false) => [
  row(
    button({ id: customId(ctx, "none1"), label: ZWSP, disabled: true }),
    button({ id: customId(ctx, "up"), emoji: EMOJIS.up, disabled }),
    button({ id: customId(ctx, "none2"), label: ZWSP, disabled: true })
  ),
  row(
    button({ id: customId(ctx, "left"), emoji: EMOJIS.left, disabled }),
    button({ id: customId(ctx, "down"), emoji: EMOJIS.down, disabled }),
    button({ id: customId(ctx, "right"), emoji: EMOJIS.right, disabled })
  )
], "components");
var render = /* @__PURE__ */ __name(async (state, ctx, over) => ({
  embeds: [
    {
      author: author(ctx),
      title: "2048",
      color: colors.blurple,
      image: { url: "attachment://board.png" },
      fields: [
        {
          name: over ? "Total Score" : "Current Score",
          value: state.score.toString()
        }
      ]
    }
  ],
  components: components(ctx, over),
  files: [{ name: "board.png", data: await render2048(state.board) }]
}), "render");
var game2048 = {
  versus: false,
  timeoutMs: 6e4,
  notPlayerMessage: /* @__PURE__ */ __name((ctx) => `Only <@${ctx.player.id}> can use this menu.`, "notPlayerMessage"),
  create: /* @__PURE__ */ __name(() => {
    const state = {
      board: new Array(LENGTH * LENGTH).fill(0),
      score: 0
    };
    placeRandomTile(state);
    placeRandomTile(state);
    return state;
  }, "create"),
  start: /* @__PURE__ */ __name((state, ctx) => render(state, ctx, false), "start"),
  click: /* @__PURE__ */ __name(async (state, ctx, _userId, action) => {
    if (!["up", "down", "left", "right"].includes(action))
      return { type: "ack" };
    if (shiftBoard(state, action)) placeRandomTile(state);
    const over = isGameOver(state);
    return {
      type: "update",
      render: await render(state, ctx, over),
      end: over
    };
  }, "click"),
  timeout: /* @__PURE__ */ __name((state, ctx) => render(state, ctx, true), "timeout")
};

// src/worker/games/impl/connect4.ts
var EMOJIS2 = { board: "\u26AB", player1: "\u{1F534}", player2: "\u{1F7E1}" };
var COLUMN_EMOJIS = ["1\uFE0F\u20E3", "2\uFE0F\u20E3", "3\uFE0F\u20E3", "4\uFE0F\u20E3", "5\uFE0F\u20E3", "6\uFE0F\u20E3", "7\uFE0F\u20E3"];
var cell = /* @__PURE__ */ __name((state, x2, y2) => state.board[y2 * 7 + x2] ?? 0, "cell");
var emoji = /* @__PURE__ */ __name((n3) => n3 === 1 ? EMOJIS2.player1 : n3 === 2 ? EMOJIS2.player2 : EMOJIS2.board, "emoji");
var boardContent = /* @__PURE__ */ __name((state) => {
  let out = "";
  for (let y2 = 0; y2 < 6; y2++) {
    for (let x2 = 0; x2 < 7; x2++) out += emoji(cell(state, x2, y2));
    out += "\n";
  }
  return `${out}${COLUMN_EMOJIS.join("")}`;
}, "boardContent");
var isWinAt = /* @__PURE__ */ __name((state, x2, y2, number) => {
  const get2 = /* @__PURE__ */ __name((px, py) => px >= 0 && px < 7 && py >= 0 && py < 6 ? cell(state, px, py) : 0, "get");
  for (const [dx, dy] of [
    [1, 0],
    [0, 1],
    [1, 1],
    [1, -1]
  ]) {
    let count = 1;
    for (const sign2 of [1, -1]) {
      for (let step = 1; step < 4; step++) {
        if (get2(x2 + dx * step * sign2, y2 + dy * step * sign2) !== number) break;
        count++;
      }
    }
    if (count >= 4) return true;
  }
  return false;
}, "isWinAt");
var components2 = /* @__PURE__ */ __name((state, ctx, disabled = false) => {
  const make = /* @__PURE__ */ __name((column) => button({
    id: customId(ctx, String(column)),
    emoji: COLUMN_EMOJIS[column],
    disabled: disabled || cell(state, column, 0) !== 0
  }), "make");
  return [row(...[0, 1, 2, 3].map(make)), row(...[4, 5, 6].map(make))];
}, "components");
var turn = /* @__PURE__ */ __name((state, ctx) => {
  const player = state.isPlayer1Turn ? ctx.player : ctx.opponent;
  return `${state.isPlayer1Turn ? EMOJIS2.player1 : EMOJIS2.player2} | It's player **${player?.name}**'s turn.`;
}, "turn");
var playing = /* @__PURE__ */ __name((state, ctx) => ({
  embeds: [
    {
      title: "Connect 4",
      color: colors.blurple,
      footer: versus(ctx),
      description: boardContent(state),
      fields: [{ name: "Game Status", value: turn(state, ctx) }]
    }
  ],
  components: components2(state, ctx)
}), "playing");
var finished = /* @__PURE__ */ __name((state, ctx, outcome) => {
  const winner = state.isPlayer1Turn ? ctx.player : ctx.opponent;
  const message = outcome === "win" ? `${state.isPlayer1Turn ? EMOJIS2.player1 : EMOJIS2.player2} | **${winner ? mention(winner) : ""}** won the Connect 4 Game.` : outcome === "tie" ? "The Game tied! No one won the Game!" : "The Game went unfinished! No one won the Game!";
  return {
    embeds: [
      {
        title: "Connect 4",
        color: colors.blurple,
        footer: versus(ctx),
        description: boardContent(state),
        fields: [{ name: "Game Status", value: message }]
      }
    ],
    components: components2(state, ctx, true)
  };
}, "finished");
var connect4 = {
  versus: true,
  timeoutMs: 6e4,
  notPlayerMessage: /* @__PURE__ */ __name((ctx) => `Only ${mention(ctx.player)} and ${ctx.opponent ? mention(ctx.opponent) : ""} can use this menu.`, "notPlayerMessage"),
  create: /* @__PURE__ */ __name(() => ({ board: new Array(42).fill(0), isPlayer1Turn: true }), "create"),
  start: /* @__PURE__ */ __name((state, ctx) => playing(state, ctx), "start"),
  click: /* @__PURE__ */ __name((state, ctx, userId, action) => {
    const current = state.isPlayer1Turn ? ctx.player : ctx.opponent;
    if (userId !== current?.id) return { type: "ack" };
    const column = Number(action);
    if (!Number.isInteger(column) || column < 0 || column > 6)
      return { type: "ack" };
    const number = state.isPlayer1Turn ? 1 : 2;
    let placedY = -1;
    for (let y2 = 5; y2 >= 0; y2--) {
      if (cell(state, column, y2) === 0) {
        state.board[column + y2 * 7] = number;
        placedY = y2;
        break;
      }
    }
    if (placedY === -1) return { type: "ack" };
    if (isWinAt(state, column, placedY, number))
      return { type: "update", render: finished(state, ctx, "win"), end: true };
    if (!state.board.includes(0))
      return { type: "update", render: finished(state, ctx, "tie"), end: true };
    state.isPlayer1Turn = !state.isPlayer1Turn;
    return { type: "update", render: playing(state, ctx) };
  }, "click"),
  timeout: /* @__PURE__ */ __name((state, ctx) => finished(state, ctx, "timeout"), "timeout")
};

// src/worker/games/impl/flood.ts
init_v10();
var SIZE = 13;
var MAX_TURNS = 25;
var EMOJIS3 = ["\u{1F7E5}", "\u{1F7E6}", "\u{1F7E7}", "\u{1F7EA}", "\u{1F7E9}"];
var boardContent2 = /* @__PURE__ */ __name((state) => {
  let out = "";
  for (let y2 = 0; y2 < SIZE; y2++) {
    for (let x2 = 0; x2 < SIZE; x2++)
      out += EMOJIS3[state.board[y2 * SIZE + x2] ?? 0];
    out += "\n";
  }
  return out;
}, "boardContent");
var actionRow = /* @__PURE__ */ __name((ctx, disabled = false) => row(
  ...EMOJIS3.map(
    (emoji2, i3) => button({
      id: customId(ctx, String(i3)),
      style: ButtonStyle.Primary,
      emoji: emoji2,
      disabled
    })
  )
), "actionRow");
var playing2 = /* @__PURE__ */ __name((state, ctx) => ({
  embeds: [
    {
      author: author(ctx),
      title: "Flood",
      color: colors.blurple,
      fields: [{ name: "Turns", value: `${state.turns}/${MAX_TURNS}` }],
      description: boardContent2(state)
    }
  ],
  components: [actionRow(ctx)]
}), "playing");
var finished2 = /* @__PURE__ */ __name((state, ctx, won) => ({
  embeds: [
    {
      author: author(ctx),
      title: "Flood",
      color: colors.blurple,
      description: boardContent2(state),
      fields: [
        {
          name: "Game Over",
          value: won ? `You won! You took **${state.turns}** turns.` : `You lost! You took **${state.turns}** turns.`
        }
      ]
    }
  ],
  components: [actionRow(ctx, true)]
}), "finished");
var update2 = /* @__PURE__ */ __name((state, selected) => {
  const first = state.board[0];
  if (selected === first) return "none";
  state.turns += 1;
  const queue = [{ x: 0, y: 0 }];
  const visited = /* @__PURE__ */ new Set();
  while (queue.length) {
    const { x: x2, y: y2 } = queue.shift();
    const index = y2 * SIZE + x2;
    if (visited.has(index)) continue;
    visited.add(index);
    if (state.board[index] !== first) continue;
    state.board[index] = selected;
    if (y2 > 0) queue.push({ x: x2, y: y2 - 1 });
    if (y2 < SIZE - 1) queue.push({ x: x2, y: y2 + 1 });
    if (x2 > 0) queue.push({ x: x2 - 1, y: y2 });
    if (x2 < SIZE - 1) queue.push({ x: x2 + 1, y: y2 });
  }
  const won = state.board.every((cell2) => cell2 === selected);
  if (state.turns >= MAX_TURNS && !won) return "lose";
  if (won) return "win";
  return "none";
}, "update");
var flood = {
  versus: false,
  timeoutMs: 12e4,
  notPlayerMessage: /* @__PURE__ */ __name((ctx) => `Only <@${ctx.player.id}> can use these buttons.`, "notPlayerMessage"),
  create: /* @__PURE__ */ __name(() => ({
    board: Array.from({ length: SIZE * SIZE }, () => randomInt(EMOJIS3.length)),
    turns: 0
  }), "create"),
  start: /* @__PURE__ */ __name((state, ctx) => playing2(state, ctx), "start"),
  click: /* @__PURE__ */ __name((state, ctx, _userId, action) => {
    const selected = Number(action);
    if (!Number.isInteger(selected) || selected < 0 || selected >= EMOJIS3.length)
      return { type: "ack" };
    const result = update2(state, selected);
    if (result === "win")
      return { type: "update", render: finished2(state, ctx, true), end: true };
    if (result === "lose")
      return { type: "update", render: finished2(state, ctx, false), end: true };
    return { type: "update", render: playing2(state, ctx) };
  }, "click"),
  timeout: /* @__PURE__ */ __name((state, ctx) => finished2(state, ctx, false), "timeout")
};

// src/worker/games/impl/memory.ts
init_v10();
var SIZE2 = 5;
var JOKER = "\u{1F0CF}";
var POOL = [
  "\u{1F349}",
  "\u{1F347}",
  "\u{1F34A}",
  "\u{1F34B}",
  "\u{1F96D}",
  "\u{1F34E}",
  "\u{1F34F}",
  "\u{1F95D}",
  "\u{1F965}",
  "\u{1F353}",
  "\u{1F352}",
  "\u{1FAD0}",
  "\u{1F34D}",
  "\u{1F345}",
  "\u{1F350}",
  "\u{1F954}",
  "\u{1F33D}",
  "\u{1F955}",
  "\u{1F96C}",
  "\u{1F966}"
];
var hidden = /* @__PURE__ */ __name(() => ({ e: null, s: ButtonStyle.Secondary, d: false }), "hidden");
var components3 = /* @__PURE__ */ __name((state, ctx, disabled = false) => Array.from(
  { length: SIZE2 },
  (_2, y2) => row(
    ...Array.from({ length: SIZE2 }, (_3, x2) => {
      const tile = state.tiles[y2 * SIZE2 + x2];
      return button({
        id: customId(ctx, `${x2}-${y2}`),
        style: tile.s,
        label: ZWSP,
        emoji: tile.e,
        disabled: disabled || tile.d
      });
    })
  )
), "components");
var embed = /* @__PURE__ */ __name((ctx, description) => ({
  author: author(ctx),
  title: "Memory",
  color: colors.blurple,
  description
}), "embed");
var finished3 = /* @__PURE__ */ __name((state, ctx, won) => ({
  embeds: [
    embed(
      ctx,
      won ? `**You won the Game! You turned a total of \`${state.tilesTurned}\` tiles.**` : `**You lost the Game! You turned a total of \`${state.tilesTurned}\` tiles.**`
    )
  ],
  components: components3(state, ctx, true)
}), "finished");
var memory = {
  versus: false,
  timeoutMs: 12e4,
  notPlayerMessage: /* @__PURE__ */ __name((ctx) => `Only <@${ctx.player.id}> can use this menu.`, "notPlayerMessage"),
  create: /* @__PURE__ */ __name(() => {
    const chosen = shuffle([...POOL]).slice(0, 12);
    const emojis = shuffle([...chosen, ...chosen, JOKER]);
    return {
      emojis,
      tiles: emojis.map(hidden),
      selected: null,
      remainingPairs: 12,
      tilesTurned: 0
    };
  }, "create"),
  start: /* @__PURE__ */ __name((state, ctx) => ({
    embeds: [
      embed(ctx, "**Click on the buttons to match emojis with their pairs.**")
    ],
    components: components3(state, ctx)
  }), "start"),
  click: /* @__PURE__ */ __name((state, ctx, _userId, action) => {
    const [xs, ys] = action.split("-");
    const x2 = Number(xs);
    const y2 = Number(ys);
    if (!Number.isInteger(x2) || !Number.isInteger(y2)) return { type: "ack" };
    if (x2 < 0 || x2 >= SIZE2 || y2 < 0 || y2 >= SIZE2) return { type: "ack" };
    const index = y2 * SIZE2 + x2;
    const emoji2 = state.emojis[index];
    const tile = state.tiles[index];
    if (tile.d) return { type: "ack" };
    state.tilesTurned += 1;
    if (state.selected === null) {
      state.selected = index;
      tile.e = emoji2;
      tile.s = ButtonStyle.Primary;
    } else if (state.selected === index) {
      state.selected = null;
      tile.e = null;
      tile.s = ButtonStyle.Secondary;
    } else {
      const selectedIndex = state.selected;
      const selectedEmoji = state.emojis[selectedIndex];
      const selectedTile = state.tiles[selectedIndex];
      const matched = emoji2 === selectedEmoji || selectedEmoji === JOKER || emoji2 === JOKER;
      if (selectedEmoji === JOKER || emoji2 === JOKER) {
        const other = emoji2 === JOKER ? selectedIndex : index;
        const pair = state.emojis.findIndex(
          (e3, i3) => e3 === state.emojis[other] && i3 !== other
        );
        const pairTile = state.tiles[pair];
        if (pairTile) {
          pairTile.e = state.emojis[pair];
          pairTile.s = ButtonStyle.Success;
          pairTile.d = true;
        }
      }
      for (const [t3, e3] of [
        [tile, emoji2],
        [selectedTile, selectedEmoji]
      ]) {
        t3.e = e3;
        t3.s = matched ? ButtonStyle.Success : ButtonStyle.Danger;
        t3.d = matched;
      }
      state.selected = null;
      if (!matched) {
        const shown = components3(state, ctx);
        for (const i3 of [index, selectedIndex]) state.tiles[i3] = hidden();
        return { type: "update", render: { components: shown } };
      }
      state.remainingPairs -= 1;
    }
    if (state.remainingPairs === 0)
      return { type: "update", render: finished3(state, ctx, true), end: true };
    return { type: "update", render: { components: components3(state, ctx) } };
  }, "click"),
  timeout: /* @__PURE__ */ __name((state, ctx) => finished3(state, ctx, false), "timeout")
};

// src/worker/games/impl/minesweeper.ts
init_v10();
var SIZE3 = 5;
var MINES = 5;
var NUMBER_EMOJIS = ["0\uFE0F\u20E3", "1\uFE0F\u20E3", "2\uFE0F\u20E3", "3\uFE0F\u20E3", "4\uFE0F\u20E3", "5\uFE0F\u20E3", "6\uFE0F\u20E3", "7\uFE0F\u20E3", "8\uFE0F\u20E3"];
var minesAround = /* @__PURE__ */ __name((state, x2, y2) => {
  let count = 0;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue;
      const nx = x2 + dx;
      const ny = y2 + dy;
      if (nx < 0 || nx >= SIZE3 || ny < 0 || ny >= SIZE3) continue;
      if (state.board[ny * SIZE3 + nx] === true) count++;
    }
  }
  return count;
}, "minesAround");
var hasFoundAll = /* @__PURE__ */ __name((state) => !state.board.includes(false), "hasFoundAll");
var components4 = /* @__PURE__ */ __name((state, ctx, showMines = false, found = false, disabled = false) => Array.from(
  { length: SIZE3 },
  (_2, y2) => row(
    ...Array.from({ length: SIZE3 }, (_3, x2) => {
      const cell2 = state.board[y2 * SIZE3 + x2];
      const showMine = cell2 === true && showMines;
      const numberEmoji = typeof cell2 === "number" && cell2 > 0 ? NUMBER_EMOJIS[cell2] : null;
      const emoji2 = showMine ? found ? "\u{1F6A9}" : "\u{1F4A3}" : numberEmoji;
      return button({
        id: customId(ctx, `${x2}-${y2}`),
        style: showMine ? found ? ButtonStyle.Success : ButtonStyle.Danger : typeof cell2 === "number" ? ButtonStyle.Secondary : ButtonStyle.Primary,
        emoji: emoji2,
        label: emoji2 ? void 0 : ZWSP,
        disabled
      });
    })
  )
), "components");
var embed2 = /* @__PURE__ */ __name((ctx, description) => ({
  author: author(ctx),
  title: "Minesweeper",
  color: colors.blurple,
  description
}), "embed");
var finish = /* @__PURE__ */ __name((state, ctx, timedOut) => {
  const won = !timedOut && hasFoundAll(state);
  for (let y2 = 0; y2 < SIZE3; y2++) {
    for (let x2 = 0; x2 < SIZE3; x2++) {
      if (state.board[y2 * SIZE3 + x2] !== true)
        state.board[y2 * SIZE3 + x2] = minesAround(state, x2, y2);
    }
  }
  return {
    embeds: [
      embed2(
        ctx,
        won ? "You won the Game! You successfully avoided all the mines." : "You lost the Game! Beaware of the mines next time."
      )
    ],
    components: components4(state, ctx, true, won, true)
  };
}, "finish");
var minesweeper = {
  versus: false,
  timeoutMs: 12e4,
  notPlayerMessage: /* @__PURE__ */ __name((ctx) => `Only <@${ctx.player.id}> can use this menu.`, "notPlayerMessage"),
  create: /* @__PURE__ */ __name(() => {
    const state = { board: new Array(SIZE3 * SIZE3).fill(false) };
    for (let planted = 0; planted <= MINES; ) {
      const index = randomInt(SIZE3) * SIZE3 + randomInt(SIZE3);
      if (state.board[index] !== true) {
        state.board[index] = true;
        planted++;
      }
    }
    const mines = state.board.flatMap((cell2, i3) => cell2 === true ? [i3] : []);
    const around = /* @__PURE__ */ __name((i3) => minesAround(state, i3 % SIZE3, Math.floor(i3 / SIZE3)), "around");
    const safest = mines.filter((i3) => around(i3) === 0);
    const pool = safest.length ? safest : mines;
    const first = pool[randomInt(pool.length)];
    state.board[first] = around(first);
    return state;
  }, "create"),
  start: /* @__PURE__ */ __name((state, ctx) => ({
    embeds: [
      embed2(ctx, "Click on the buttons to reveal the blocks except mines.")
    ],
    components: components4(state, ctx)
  }), "start"),
  click: /* @__PURE__ */ __name((state, ctx, _userId, action) => {
    const [xs, ys] = action.split("-");
    const x2 = Number(xs);
    const y2 = Number(ys);
    if (!Number.isInteger(x2) || !Number.isInteger(y2)) return { type: "ack" };
    if (x2 < 0 || x2 >= SIZE3 || y2 < 0 || y2 >= SIZE3) return { type: "ack" };
    const index = y2 * SIZE3 + x2;
    if (state.board[index] === true)
      return { type: "update", render: finish(state, ctx, false), end: true };
    state.board[index] = minesAround(state, x2, y2);
    if (hasFoundAll(state))
      return { type: "update", render: finish(state, ctx, false), end: true };
    return { type: "update", render: { components: components4(state, ctx) } };
  }, "click"),
  timeout: /* @__PURE__ */ __name((state, ctx) => finish(state, ctx, true), "timeout")
};

// src/worker/games/impl/rps.ts
init_v10();
var CHOICES = {
  r: { emoji: "\u{1F311}", label: "Rock" },
  p: { emoji: "\u{1F4F0}", label: "Paper" },
  s: { emoji: "\u2702\uFE0F", label: "Scissors" }
};
var actionRow2 = /* @__PURE__ */ __name((ctx, disabled = false) => row(
  ...Object.keys(CHOICES).map(
    (key) => button({
      id: customId(ctx, key),
      style: ButtonStyle.Primary,
      emoji: CHOICES[key].emoji,
      label: CHOICES[key].label,
      disabled
    })
  )
), "actionRow");
var embed3 = /* @__PURE__ */ __name((ctx) => ({
  title: "Rock Paper Scissors",
  color: colors.blurple,
  footer: versus(ctx)
}), "embed");
var playing3 = /* @__PURE__ */ __name((ctx) => ({
  embeds: [
    { ...embed3(ctx), description: "Press a button below to make a choice." }
  ],
  components: [actionRow2(ctx)]
}), "playing");
var beats = /* @__PURE__ */ __name((a3, b2) => a3 === "s" && b2 === "p" || a3 === "r" && b2 === "s" || a3 === "p" && b2 === "r", "beats");
var finished4 = /* @__PURE__ */ __name((state, ctx) => {
  const { playerChoice, opponentChoice } = state;
  let description = "The Game went unfinished! No one won the Game!";
  if (playerChoice && opponentChoice) {
    if (playerChoice === opponentChoice) {
      description = "The Game tied! No one won the Game!";
    } else {
      const winner = beats(playerChoice, opponentChoice) ? ctx.player : ctx.opponent;
      description = `**${winner ? mention(winner) : ""}** won the Game! Congratulations!`;
    }
  }
  return {
    embeds: [
      {
        ...embed3(ctx),
        description,
        fields: [
          {
            name: ctx.player.name,
            value: playerChoice ? CHOICES[playerChoice].emoji : "\u2754",
            inline: true
          },
          { name: "VS", value: "\u26A1", inline: true },
          {
            name: ctx.opponent?.name ?? "?",
            value: opponentChoice ? CHOICES[opponentChoice].emoji : "\u2754",
            inline: true
          }
        ]
      }
    ],
    components: [actionRow2(ctx, true)]
  };
}, "finished");
var rockPaperScissors = {
  versus: true,
  timeoutMs: 6e4,
  notPlayerMessage: /* @__PURE__ */ __name((ctx) => `Only ${mention(ctx.player)} and ${ctx.opponent ? mention(ctx.opponent) : ""} can use this menu.`, "notPlayerMessage"),
  create: /* @__PURE__ */ __name(() => ({ playerChoice: null, opponentChoice: null }), "create"),
  start: /* @__PURE__ */ __name((_state, ctx) => playing3(ctx), "start"),
  click: /* @__PURE__ */ __name((state, ctx, userId, action) => {
    if (!(action in CHOICES)) return { type: "ack" };
    const choice = action;
    let chose = false;
    if (userId === ctx.player.id && !state.playerChoice) {
      state.playerChoice = choice;
      chose = true;
    } else if (userId === ctx.opponent?.id && !state.opponentChoice) {
      state.opponentChoice = choice;
      chose = true;
    }
    if (!chose) return { type: "ack" };
    const message = `You choose ${CHOICES[choice].emoji}.`;
    const done = Boolean(state.playerChoice && state.opponentChoice);
    return done ? { type: "private", message, end: finished4(state, ctx) } : { type: "private", message };
  }, "click"),
  timeout: /* @__PURE__ */ __name((state, ctx) => finished4(state, ctx), "timeout")
};

// src/worker/games/impl/tictactoe.ts
init_v10();
var EMOJIS4 = { x: "\u274C", o: "\u{1F535}" };
var hasWon = /* @__PURE__ */ __name((board, player) => {
  const b2 = /* @__PURE__ */ __name((i3) => board[i3], "b");
  if (b2(0) === b2(4) && b2(0) === b2(8) && b2(0) === player) return true;
  if (b2(6) === b2(4) && b2(6) === b2(2) && b2(6) === player) return true;
  for (let i3 = 0; i3 < 3; i3++) {
    if (b2(i3 * 3) === b2(i3 * 3 + 1) && b2(i3 * 3) === b2(i3 * 3 + 2) && b2(i3 * 3) === player)
      return true;
    if (b2(i3) === b2(i3 + 3) && b2(i3) === b2(i3 + 6) && b2(i3) === player) return true;
  }
  return false;
}, "hasWon");
var turnMessage = /* @__PURE__ */ __name((state, ctx) => {
  const player = state.isPlayer1Turn ? ctx.player : ctx.opponent;
  return `${state.isPlayer1Turn ? EMOJIS4.x : EMOJIS4.o} | It's player **${player?.name}**'s turn.`;
}, "turnMessage");
var components5 = /* @__PURE__ */ __name((state, ctx, disabled = false) => {
  const rows = [];
  for (let x2 = 0; x2 < 3; x2++) {
    const buttons2 = [];
    for (let y2 = 0; y2 < 3; y2++) {
      const index = y2 * 3 + x2;
      const value = state.board[index] ?? 0;
      buttons2.push(
        button({
          id: customId(ctx, String(index)),
          style: ButtonStyle.Secondary,
          emoji: value === 1 ? EMOJIS4.x : value === 2 ? EMOJIS4.o : null,
          label: value === 0 ? ZWSP : void 0,
          disabled: disabled || value !== 0
        })
      );
    }
    rows.push(row(...buttons2));
  }
  return rows;
}, "components");
var embed4 = /* @__PURE__ */ __name((ctx, description) => ({
  title: "Tic Tac Toe",
  color: colors.blurple,
  footer: versus(ctx),
  description
}), "embed");
var playing4 = /* @__PURE__ */ __name((state, ctx) => ({
  embeds: [embed4(ctx, turnMessage(state, ctx))],
  components: components5(state, ctx)
}), "playing");
var finished5 = /* @__PURE__ */ __name((state, ctx, outcome) => {
  const p1 = hasWon(state.board, 1);
  const winner = p1 ? ctx.player : ctx.opponent;
  const message = outcome === "win" ? `${p1 ? EMOJIS4.x : EMOJIS4.o} | **${winner ? mention(winner) : ""}** won the TicTacToe Game.` : outcome === "tie" ? "The Game tied! No one won the Game!" : "The Game went unfinished! No one won the Game!";
  return {
    embeds: [embed4(ctx, message)],
    components: components5(state, ctx, true)
  };
}, "finished");
var ticTacToe = {
  versus: true,
  timeoutMs: 6e4,
  notPlayerMessage: /* @__PURE__ */ __name((ctx) => `Only ${mention(ctx.player)} and ${ctx.opponent ? mention(ctx.opponent) : ""} can use this menu.`, "notPlayerMessage"),
  create: /* @__PURE__ */ __name(() => ({ board: new Array(9).fill(0), isPlayer1Turn: true }), "create"),
  start: /* @__PURE__ */ __name((state, ctx) => playing4(state, ctx), "start"),
  click: /* @__PURE__ */ __name((state, ctx, userId, action) => {
    const current = state.isPlayer1Turn ? ctx.player : ctx.opponent;
    if (userId !== current?.id) return { type: "ack" };
    const index = Number(action);
    if (!Number.isInteger(index) || index < 0 || index > 8)
      return { type: "ack" };
    if (state.board[index] !== 0) return { type: "ack" };
    state.board[index] = state.isPlayer1Turn ? 1 : 2;
    if (hasWon(state.board, 1) || hasWon(state.board, 2))
      return { type: "update", render: finished5(state, ctx, "win"), end: true };
    if (!state.board.includes(0))
      return { type: "update", render: finished5(state, ctx, "tie"), end: true };
    state.isPlayer1Turn = !state.isPlayer1Turn;
    return { type: "update", render: playing4(state, ctx) };
  }, "click"),
  timeout: /* @__PURE__ */ __name((state, ctx) => finished5(state, ctx, "timeout"), "timeout")
};

// src/worker/games/registry.ts
var games2 = {
  "2048": game2048,
  connectfour: connect4,
  flood,
  memorymatcher: memory,
  minesweeper,
  rockpaperscissors: rockPaperScissors,
  tictactoe: ticTacToe
};
var versusNames = {
  connectfour: "Connect 4",
  rockpaperscissors: "Rock Paper Scissors",
  tictactoe: "Tic Tac Toe"
};

// src/worker/games/versus.ts
init_v10();
var REQUEST_TIMEOUT_MS = 6e4;
var buttons = /* @__PURE__ */ __name((ctx, disabled = false) => row(
  button({
    id: customId(ctx, "accept"),
    style: ButtonStyle.Success,
    label: "Accept",
    disabled
  }),
  button({
    id: customId(ctx, "reject"),
    style: ButtonStyle.Danger,
    label: "Reject",
    disabled
  })
), "buttons");
var request = /* @__PURE__ */ __name((ctx, name) => ({
  content: ctx.opponent ? mention(ctx.opponent) : void 0,
  embeds: [
    {
      color: colors.blue,
      description: `${mention(ctx.player)} has invited you for a round of **${name}**.`
    }
  ],
  components: [buttons(ctx)],
  allowedMentions: { parse: ["users"] }
}), "request");
var rejected = /* @__PURE__ */ __name((ctx, name) => ({
  embeds: [
    {
      color: colors.red,
      description: `The player ${ctx.opponent ? mention(ctx.opponent) : ""} denied your request for a round of **${name}**.`
    }
  ],
  components: [buttons(ctx, true)]
}), "rejected");
var noResponse = /* @__PURE__ */ __name((ctx) => ({
  embeds: [
    {
      color: colors.yellow,
      description: `Dropped the game as the player ${ctx.opponent ? mention(ctx.opponent) : ""} did not respond.`
    }
  ],
  components: [buttons(ctx, true)]
}), "noResponse");

// src/worker/games/room.ts
var KEY = "game";
var API2 = "https://discord.com/api/v10";
var TOKEN_LIFETIME_MS = 14 * 6e4;
var toPlayer = /* @__PURE__ */ __name((user) => ({
  id: user.id,
  name: user.global_name || user.username,
  avatar: avatarUrl(user, { size: 128 })
}), "toPlayer");
var userOf = /* @__PURE__ */ __name((interaction) => {
  const user = interaction.member?.user ?? interaction.user;
  if (!user) throw new Error("Interaction has no user");
  return user;
}, "userOf");
var GameRoom = class {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }
  state;
  env;
  static {
    __name(this, "GameRoom");
  }
  async fetch(request2) {
    const path = new URL(request2.url).pathname;
    const body = await request2.json();
    return this.state.blockConcurrencyWhile(async () => {
      if (path === "/start" && body.game)
        return this.start(body.interaction, body.game);
      if (path === "/click") return this.click(body.interaction);
      return new Response("Not found", { status: 404 });
    });
  }
  async alarm() {
    await this.state.blockConcurrencyWhile(async () => {
      const record = await this.load();
      if (!record) return;
      if (Date.now() < record.expiresAt) {
        await this.state.storage.setAlarm(record.expiresAt);
        return;
      }
      const render2 = await this.timeoutRender(record);
      await this.end();
      await this.editMessage(record, render2).catch(() => void 0);
    });
  }
  // ---- start ----
  async start(interaction, game) {
    const definition = games2[game];
    if (!definition) return privateMessage("Unknown game.");
    const player = toPlayer(userOf(interaction));
    const opponent = definition.versus ? toPlayer(new WorkerCommandOptions(interaction).getUser("user", true)) : null;
    const now = Date.now();
    const record = {
      id: interaction.id,
      game,
      phase: definition.versus ? "request" : "playing",
      player,
      opponent,
      data: definition.create(),
      expiresAt: now + (definition.versus ? REQUEST_TIMEOUT_MS : definition.timeoutMs),
      appId: interaction.application_id,
      msgToken: interaction.token,
      msgTokenAt: now,
      channelId: interaction.channel?.id ?? interaction.channel_id
    };
    await this.save(record);
    const render2 = record.phase === "request" ? request(this.ctx(record), versusNames[game] ?? game) : await definition.start(record.data, this.ctx(record));
    return callback(InteractionResponseType.ChannelMessageWithSource, render2);
  }
  // ---- click ----
  async click(interaction) {
    const record = await this.load();
    if (!record) return privateMessage("This game has ended.");
    const definition = games2[record.game];
    if (!definition) return privateMessage("This game has ended.");
    const ctx = this.ctx(record);
    const userId = userOf(interaction).id;
    const action = interaction.data.custom_id.split(":").slice(2).join(":");
    record.channelId = interaction.channel_id ?? record.channelId;
    record.messageId = interaction.message.id;
    if (Date.now() >= record.expiresAt) {
      const render2 = await this.timeoutRender(record);
      await this.end();
      return update(render2);
    }
    if (record.phase === "request") {
      if (userId !== record.opponent?.id) return ack();
      if (action === "reject") {
        await this.end();
        return update(rejected(ctx, versusNames[record.game] ?? record.game));
      }
      if (action !== "accept") return ack();
      record.phase = "playing";
      record.expiresAt = Date.now() + definition.timeoutMs;
      this.touchToken(record, interaction);
      await this.save(record);
      const render2 = await definition.start(record.data, ctx);
      return update({ ...render2, content: "" });
    }
    record.expiresAt = Date.now() + definition.timeoutMs;
    if (userId !== record.player.id && userId !== record.opponent?.id) {
      await this.save(record);
      return privateMessage(definition.notPlayerMessage(ctx));
    }
    const result = await definition.click(record.data, ctx, userId, action);
    switch (result.type) {
      case "deny":
        await this.save(record);
        return privateMessage(result.message);
      case "ack":
        this.touchToken(record, interaction);
        await this.save(record);
        return ack();
      case "update":
        if (result.end) {
          await this.end();
        } else {
          this.touchToken(record, interaction);
          await this.save(record);
        }
        return update(result.render);
      case "private":
        if (result.end) {
          await this.end();
          await this.editMessage(record, result.end).catch(() => void 0);
        } else {
          await this.save(record);
        }
        return privateMessage(result.message);
    }
  }
  // ---- helpers ----
  ctx(record) {
    return { id: record.id, player: record.player, opponent: record.opponent };
  }
  timeoutRender(record) {
    if (record.phase === "request") return noResponse(this.ctx(record));
    return games2[record.game].timeout(
      record.data,
      this.ctx(record)
    );
  }
  /** Remember a token that can edit the game message. */
  touchToken(record, interaction) {
    record.msgToken = interaction.token;
    record.msgTokenAt = Date.now();
  }
  async load() {
    return await this.state.storage.get(KEY);
  }
  async save(record) {
    await this.state.storage.put(KEY, record);
    await this.state.storage.setAlarm(record.expiresAt);
  }
  async end() {
    await this.state.storage.deleteAlarm();
    await this.state.storage.deleteAll();
  }
  /** Edit the game message without a click. Used for timeouts and for the end of RPS. */
  async editMessage(record, render2) {
    const { body, headers } = toBody(toPayload(render2), render2.files);
    if (Date.now() - record.msgTokenAt < TOKEN_LIFETIME_MS) {
      await fetch(
        `${API2}/webhooks/${record.appId}/${record.msgToken}/messages/@original`,
        { method: "PATCH", headers, body }
      );
      return;
    }
    if (record.channelId && record.messageId) {
      await fetch(
        `${API2}/channels/${record.channelId}/messages/${record.messageId}`,
        {
          method: "PATCH",
          headers: {
            ...headers,
            Authorization: `Bot ${this.env.DISCORD_TOKEN}`
          },
          body
        }
      );
    }
  }
};

// src/worker/index.ts
async function verifyDiscordRequest(request2, env) {
  const signature = request2.headers.get("x-signature-ed25519");
  const timestamp2 = request2.headers.get("x-signature-timestamp");
  const body = await request2.text();
  const isValidRequest = signature && timestamp2 && await (0, import_discord_interactions.verifyKey)(body, signature, timestamp2, env.DISCORD_PUBLIC_KEY);
  return isValidRequest ? body : null;
}
__name(verifyDiscordRequest, "verifyDiscordRequest");
var index_default = {
  async fetch(request2, env, ctx) {
    const url = new URL(request2.url);
    const api = await handleApi(
      request2,
      env,
      url.pathname
    );
    if (api) return api;
    if (url.pathname !== "/interactions" && url.pathname !== "/events")
      return await env.ASSETS.fetch(request2);
    if (request2.method !== "POST")
      return new Response("Method not allowed", { status: 405 });
    if (!request2.headers.get("content-type")?.includes("application/json"))
      return new Response("Bad request content type.", { status: 400 });
    const body = await verifyDiscordRequest(request2, env);
    if (body === null) {
      return new Response("Bad request signature.", { status: 401 });
    }
    if (url.pathname === "/events")
      return receiveWebhookEvent(
        body,
        env,
        (promise) => ctx.waitUntil(promise)
      );
    const interaction = JSON.parse(body);
    if (interaction.type === InteractionType.Ping) {
      return new Response(
        JSON.stringify({ type: InteractionResponseType.Pong }),
        {
          headers: { "Content-Type": "application/json" }
        }
      );
    }
    try {
      if (interaction.type === InteractionType.ApplicationCommand) {
        const context = {
          env,
          waitUntil: /* @__PURE__ */ __name((promise) => ctx.waitUntil(promise), "waitUntil")
        };
        switch (interaction.data.name) {
          case "fun": {
            const { execute: execute29 } = await Promise.resolve().then(() => (init_fun(), fun_exports));
            return await execute29(interaction, context);
          }
          case "utility": {
            const { execute: execute29 } = await Promise.resolve().then(() => (init_utility(), utility_exports));
            return await execute29(interaction, context);
          }
          case "games": {
            const { execute: execute29 } = await Promise.resolve().then(() => (init_games(), games_exports));
            return await execute29(interaction, context);
          }
          default:
            return Response.json({ error: "Unknown command" }, { status: 400 });
        }
      }
      if (interaction.type === InteractionType.MessageComponent) {
        if (interaction.data.custom_id.startsWith("g:")) {
          const { clickGame: clickGame2 } = await Promise.resolve().then(() => (init_start(), start_exports));
          return await clickGame2(interaction, {
            env,
            waitUntil: /* @__PURE__ */ __name((promise) => ctx.waitUntil(promise), "waitUntil")
          });
        }
      }
    } catch (error) {
      console.error("Interaction failed:", error);
      return Response.json({
        type: InteractionResponseType.ChannelMessageWithSource,
        data: { content: "Something went wrong!", flags: 64 }
      });
    }
    console.warn("Unhandled interaction type:", interaction.type);
    return Response.json({ error: "Unhandled interaction" }, { status: 400 });
  }
};
export {
  GameRoom,
  index_default as default
};
/*! Bundled license information:

@sapphire/shapeshift/dist/esm/index.mjs:
  (**
   * @license MIT
   * @copyright 2020 Colin McDonnell
   * @see https://github.com/colinhacks/zod/blob/master/LICENSE
   *)
*/
//# sourceMappingURL=index.js.map
