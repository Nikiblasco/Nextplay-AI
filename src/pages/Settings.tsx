import { useState } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Link } from 'react-router-dom';
import { PageHead } from '@/components/shared/PageHead';
import { Card, CardHead } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Notice, Switch } from '@/components/ui/Misc';
import { Modal } from '@/components/ui/Overlay';
import { Segmented } from '@/components/ui/Segmented';
import { DEMO_PLAYER } from '@/data/demo';

export default function Settings() {
  useDocumentTitle('Settings');
  const [n, setN] = useState({ ready: true, weekly: true, drills: false, product: false });
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');
  const [del, setDel] = useState(false);
  const sw = (k: keyof typeof n, label: string, hint: string) => (
    <div className="setting"><div><div style={{ fontWeight: 560 }}>{label}</div><div className="subtle small">{hint}</div></div><Switch checked={n[k]} onChange={(v) => setN({ ...n, [k]: v })} label={label} /></div>
  );
  return (
    <>
      <PageHead eyebrow="Account" title="Settings" sub="Settings on this screen are not saved yet. They connect to your account in Phase 2." />
      <div className="grid-12 stagger">
        <div className="span-7 stack gap-5">
          <Card>
            <CardHead title="Account" />
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
              <label className="field"><span className="label">Name</span><input className="input" defaultValue={DEMO_PLAYER.name} /></label>
              <label className="field"><span className="label">Email</span><input className="input" type="email" placeholder="you@example.com" /></label>
              <label className="field"><span className="label">Team</span><input className="input" defaultValue={DEMO_PLAYER.team} /></label>
              <label className="field"><span className="label">Units</span><Segmented label="Units" value={units} onChange={setUnits} options={[{ value: 'metric', label: 'Metres' }, { value: 'imperial', label: 'Yards' }]} /></label>
            </div>
          </Card>
          <Card>
            <CardHead title="Notifications" />
            {sw('ready', 'Analysis ready', 'When a match finishes processing')}
            {sw('weekly', 'Weekly plan', 'Every Monday morning')}
            {sw('drills', 'Drill reminders', 'On training days')}
            {sw('product', 'Product updates', 'New situations and features')}
          </Card>
        </div>
        <div className="span-5 stack gap-5">
          <Card>
            <CardHead title="Privacy & consent" />
            <div className="setting"><div><div style={{ fontWeight: 560 }}>Footage consent</div><div className="subtle small">Required for players under 18</div></div><Badge tone="amber">Not recorded</Badge></div>
            <div className="setting"><div><div style={{ fontWeight: 560 }}>AI training on my footage</div><div className="subtle small">Your footage is never used to train outside models</div></div><Badge tone="mint">Never</Badge></div>
            <div className="setting"><div><div style={{ fontWeight: 560 }}>Download my data</div><div className="subtle small">Footage, analyses and plans</div></div><Button size="sm" variant="outline" disabled>Phase 2</Button></div>
            <div className="setting"><div><div style={{ fontWeight: 560, color: 'var(--coral)' }}>Delete account</div><div className="subtle small">Removes all footage and data</div></div><Button size="sm" variant="danger" onClick={() => setDel(true)}>Delete</Button></div>
          </Card>
          <Card>
            <CardHead title="Plan" />
            <div className="row between"><div><div className="h4">Free preview</div><div className="subtle small">Subscriptions come at launch</div></div><Badge>Phase 1</Badge></div>
          </Card>
          <Notice>Open-source credits and licences will be listed here. Only MIT and Apache-2.0 licensed software is used for the product’s code and models. <Link to="/" className="text-volt">About NextPlay</Link></Notice>
        </div>
      </div>
      <Modal open={del} onClose={() => setDel(false)} title="Delete your account?" footer={<><Button variant="ghost" onClick={() => setDel(false)}>Cancel</Button><Button variant="danger" disabled title="Account deletion connects in Phase 2">Delete permanently</Button></>}>
        <p className="muted">This will permanently remove your footage, analyses and training plans. This can’t be undone.</p>
        <p className="subtle small" style={{ marginTop: 12 }}>Demo: the delete button is disabled until accounts exist.</p>
      </Modal>
    </>
  );
}
