.. title: Managing my CPython Buildbots with Ansible
.. slug: ansible-for-buildbots
.. date: 2026-11-27 20:35
.. tags: cpython, buildbots
.. category: 
.. link: 
.. description: 
.. type: text

I've found myself looking after quite a few [Buildbot](https://buildbot.python.org/) workers for
CPython, and setting each one up has always been a bit of a pain. I have to
install the packages, create the worker, edit `buildbot.tac`, fill in the info
files, enable the service... and, of course, then try to remember what I did
differently on the last machine! While none of this is particularly difficult,
it's just annoying, and I only do it often enough to have forgotten the details
every time. ;-)

This week I was setting up yet another machine, a new RISC-V board (a SpacemiT K3),
and I decided that it's finally [worth the time](https://xkcd.com/1205/)
to come up with a better solution. Instead of going through it all by
hand again, I wrote [cpy-buildbots](https://github.com/StanFromIreland/cpy-buildbots).

It's a small [Ansible](https://docs.ansible.com/) playbook. Each machine runs
`ansible-pull` on a timer, so it fetches the repository and
applies it to itself once an hour. Once Ansible is installed and the worker
password is in place, adding a new worker just requires a little file with
some configuration options and one (two at most) command on the machine.
Changing something on all of them is now a simple `git push` for me.

For example, `machines/k3.yml` contains:

```yaml
worker_name: stan-riscv64-bianbu
worker_admin: "Stan Ulbrych <stan@python.org>"
worker_host_info: "SpacemiT K3, Bianbu 4 (riscv64)"
```

For a long time this felt like overkill for a handful of machines.
Now, I'm happy I finally set it up. The configuration is in one place, I can see what
changed and when, and the next worker should take minutes rather than an evening.
It also lets me easily configure things like unattended upgrades.
I expect it to pay for itself fairly quickly. :-)

Hopefully others with a similar setup will find it useful too.
