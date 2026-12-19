import assert from 'node:assert/strict'
import test from 'node:test'
import { apply, loadSkills, parseSkill } from '../index.js'

test('loads the academic skills', () => {
  const skills = loadSkills()
  assert.deepEqual(skills.map(skill => skill.name).sort(), ['academic-grant-ethics', 'academic-sr-meta', 'academic-submission'])
  for (const skill of skills) {
    assert.ok(skill.description.length > 20)
    assert.ok(skill.whenToUse.length > 10)
    assert.match(skill.content, /未运行/u)
  }
  assert.ok(skills.find(skill => skill.name === 'academic-submission').content.includes('manuscript_check'))
  assert.ok(skills.find(skill => skill.name === 'academic-grant-ethics').content.includes('irb_check'))
  assert.ok(skills.find(skill => skill.name === 'academic-sr-meta').content.includes('ma_pool'))
})

test('rejects malformed frontmatter', () => {
  assert.throws(() => parseSkill('no frontmatter', '/x'), /frontmatter/u)
  assert.throws(() => parseSkill('---\nname: Bad_Name\ndescription: x\n---\nbody', '/x'), /skill name/u)
  assert.throws(() => parseSkill('---\nname: dup\nname: dup\ndescription: x\n---\nbody', '/x'), /duplicate/u)
  assert.throws(() => parseSkill('---\nname: bad\nnot a pair\ndescription: x\n---\nbody', '/x'), /key: value/u)
})

test('registers the skill and honours enabled', () => {
  const registered = []
  const ctx = {
    get: name => name === 'skills'
      ? { register: skill => { registered.push(skill); return () => {} } }
      : undefined,
    effect: fn => fn(),
  }
  apply(ctx, {})
  assert.equal(registered.length, 3)
  assert.deepEqual(registered.map(skill => skill.name).sort(), ['academic-grant-ethics', 'academic-sr-meta', 'academic-submission'])
  assert.equal(registered[0].metadata.provider, 'dsh-academic-workbench')

  registered.length = 0
  apply(ctx, { enabled: false })
  assert.equal(registered.length, 0)
})

test('registers the /science discovery command', () => {
  const commands = []
  const ctx = {
    get: name => name === 'skills'
      ? { register: () => () => {} }
      : name === 'commands'
        ? { register: command => { commands.push(command); return () => {} } }
        : undefined,
    effect: fn => fn(),
  }
  apply(ctx, {})
  assert.deepEqual(commands.map(command => command.name), ['science'])
  const sent = []
  const result = commands[0].handler({ agent: { steer: message => sent.push(message) }, rawInput: 'NSFC 预检' })
  assert.equal(result.kind, 'success')
  assert.match(result.text, /已交给/u)
  assert.equal(sent.length, 1)
  assert.match(sent[0].content[0].text, /academic-submission/u)
  assert.match(sent[0].content[0].text, /NSFC 预检/u)
})
